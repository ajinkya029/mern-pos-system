import Product from "../models/Product.js";
export async function listProducts(req, res) {
  const { q, category } = req.query;
  const filter = { active: true };
  if (category && category !== "All") filter.category = category;
  if (q)
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { sku: { $regex: q, $options: "i" } },
      { barcode: { $regex: q, $options: "i" } },
    ];
  const products = await Product.find(filter).sort({ name: 1 });
  res.json(products);
}
export async function createProduct(req, res) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (e) {
    res
      .status(e.code === 11000 ? 409 : 400)
      .json({ message: e.code === 11000 ? "SKU already exists" : e.message });
  }
}
export async function updateProduct(req, res) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}
export async function deleteProduct(req, res) {
  const p = await Product.findByIdAndUpdate(
    req.params.id,
    { active: false },
    { new: true },
  );
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product archived" });
}
