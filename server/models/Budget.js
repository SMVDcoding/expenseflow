import mongoose from "mongoose";
import { categories } from "../config/categories.js";

const budgetSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    month: { type: String, required: true, match: /^\d{4}-(0[1-9]|1[0-2])$/ },
    category: {
      type: String,
      required: true,
      enum: ["Overall", ...categories.expense],
    },
    amount: { type: Number, required: true, min: 1 },
  },
  { timestamps: true }
);

budgetSchema.index({ user: 1, month: 1, category: 1 }, { unique: true });

export default mongoose.model("Budget", budgetSchema);
