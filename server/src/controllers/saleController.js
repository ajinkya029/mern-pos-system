import mongoose from "mongoose";
import Product from "../models/Product.js";
import Sale from "../models/Sale.js";
export async function createSale(req, res) {
  const session = await mongoose.startSession();
  try {
    let created;
    await session.withTransaction(async () => {
      const {
        items,
        discount = 0,
        tax = 0,
        paymentMethod = "cash",
        amountPaid,
        customerName = "Walk-in customer",
      } = req.body;
      if (!Array.isArray(items) || !items.length)
        throw new Error("Add at least one item");
      const normalized = [];
      let subtotal = 0;
      for (const line of items) {
        const product = await Product.findById(line.product).session(session);
        const quantity = Number(line.quantity);
        if (!product || !product.active)
          throw new Error(`Product unavailable: ${line.name || "item"}`);
        if (!Number.isInteger(quantity) || quantity < 1)
          throw new Error("Quantity must be a positive whole number");
        if (product.stock < quantity)
          throw new Error(
            `Insufficient stock for ${product.name} (available: ${product.stock})`,
          );
        const total = product.price * quantity;
        subtotal += total;
        normalized.push({
          product: product._id,
          name: product.name,
          sku: product.sku,
          quantity,
          price: product.price,
          total,
        });
        product.stock -= quantity;
        await product.save({ session });
      }
      const d = Number(discount),
        t = Number(tax),
        grand = Math.max(0, subtotal - d + t),
        paid = Number(amountPaid ?? grand);
      if (d < 0 || t < 0 || d > subtotal)
        throw new Error("Invalid discount or tax");
      if (paid < grand) throw new Error("Amount paid is less than total");
      const receiptNumber = `POS-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;
      [created] = await Sale.create(
        [
          {
            receiptNumber,
            items: normalized,
            subtotal,
            discount: d,
            tax: t,
            total: grand,
            paymentMethod,
            amountPaid: paid,
            change: paid - grand,
            customerName,
            cashier: req.user._id,
          },
        ],
        { session },
      );
    });
    res
      .status(201)
      .json(await Sale.findById(created._id).populate("cashier", "name"));
  } catch (e) {
    res.status(400).json({ message: e.message });
  } finally {
    await session.endSession();
  }
}
export async function listSales(req, res) {
  const { from, to, q } = req.query;
  const filter = {};
  if (from || to)
    filter.createdAt = {
      ...(from ? { $gte: new Date(from) } : {}),
      ...(to ? { $lte: new Date(`${to}T23:59:59.999`) } : {}),
    };
  if (q) filter.receiptNumber = { $regex: q, $options: "i" };
  const sales = await Sale.find(filter)
    .populate("cashier", "name")
    .sort({ createdAt: -1 })
    .limit(500);
  res.json(sales);
}
export async function saleStats(req, res) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const [today, all, products, lowStock] = await Promise.all([
    Sale.aggregate([
      { $match: { createdAt: { $gte: start } } },
      {
        $group: { _id: null, revenue: { $sum: "$total" }, count: { $sum: 1 } },
      },
    ]),
    Sale.aggregate([
      {
        $group: { _id: null, revenue: { $sum: "$total" }, count: { $sum: 1 } },
      },
    ]),
    Product.countDocuments({ active: true }),
    Product.countDocuments({ active: true, stock: { $lte: 5 } }),
  ]);
  const recent = await Sale.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select("receiptNumber total paymentMethod createdAt");
  res.json({
    todayRevenue: today[0]?.revenue || 0,
    todayOrders: today[0]?.count || 0,
    totalRevenue: all[0]?.revenue || 0,
    totalOrders: all[0]?.count || 0,
    products,
    lowStock,
    recent,
  });
}
