import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Product from "./models/Product.js";
await mongoose.connect(process.env.MONGODB_URI);
const email = "admin@posdemo.com";
await User.deleteMany({ email });
await User.create({
  name: "POS Admin",
  email,
  password: await bcrypt.hash("Admin123!", 12),
  role: "admin",
});
const data = [
  ["Classic T-Shirt", "TSH-001", "Clothing", 499, 220, 35],
  ["Denim Jeans", "JNS-001", "Clothing", 1299, 650, 18],
  ["Coffee Mug", "MUG-001", "Home", 249, 90, 42],
  ["Wireless Mouse", "ELC-001", "Electronics", 799, 420, 12],
  ["USB-C Cable", "ELC-002", "Electronics", 399, 140, 4],
  ["Notebook A5", "STA-001", "Stationery", 99, 35, 60],
  ["Ball Pen Pack", "STA-002", "Stationery", 149, 55, 28],
  ["Water Bottle", "HOM-001", "Home", 349, 130, 16],
  ["Phone Stand", "ELC-003", "Electronics", 299, 100, 9],
  ["Canvas Tote Bag", "BAG-001", "Accessories", 599, 240, 21],
];
await Product.deleteMany({});
await Product.insertMany(
  data.map(([name, sku, category, price, cost, stock]) => ({
    name,
    sku,
    category,
    price,
    cost,
    stock,
  })),
);
console.log("Seed complete. Login:", email, "Password: Admin123!");
await mongoose.disconnect();
