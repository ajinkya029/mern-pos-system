import mongoose from "mongoose";
const itemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    sku: String,
    quantity: { type: Number, min: 1 },
    price: { type: Number, min: 0 },
    total: { type: Number, min: 0 },
  },
  { _id: false },
);
const schema = new mongoose.Schema(
  {
    receiptNumber: { type: String, required: true, unique: true },
    items: [itemSchema],
    subtotal: Number,
    discount: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: Number,
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "upi"],
      default: "cash",
    },
    amountPaid: Number,
    change: Number,
    customerName: { type: String, default: "Walk-in customer" },
    cashier: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
export default mongoose.model("Sale", schema);
