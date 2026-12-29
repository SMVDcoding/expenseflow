import mongoose from "mongoose";
import { categories } from "../config/categories.js";

const isRealDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    description: { type: String, required: true, trim: true, maxlength: 100 },
    amount: { type: Number, required: true, min: 0.01, max: 1000000000 },
    category: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          return Boolean(categories[this.type]?.includes(value));
        },
        message: "Category does not match the transaction type",
      },
    },
    date: {
      type: String,
      required: true,
      validate: [isRealDate, "Invalid date"],
    },
  },
  { timestamps: true }
);

transactionSchema.index({ user: 1, date: -1 });

export default mongoose.model("Transaction", transactionSchema);
