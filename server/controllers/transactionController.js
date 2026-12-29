import Transaction from "../models/Transaction.js";

const fields = ["type", "description", "amount", "category", "date"];

// Copy only the fields a user is allowed to set
const pickFields = (body = {}) =>
  Object.fromEntries(
    fields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  );

const notFound = (res) =>
  res.status(404).json({ success: false, message: "Transaction not found" });

export const getTransactions = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).sort({
    date: -1,
    createdAt: -1,
  });
  res.json({ success: true, data: { transactions } });
};

export const createTransaction = async (req, res) => {
  const transaction = await Transaction.create({
    ...pickFields(req.body),
    user: req.user._id,
  });
  res.status(201).json({ success: true, data: { transaction } });
};

export const updateTransaction = async (req, res) => {
  const transaction = await Transaction.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!transaction) return notFound(res);

  transaction.set(pickFields(req.body));
  await transaction.save();
  res.json({ success: true, data: { transaction } });
};

export const deleteTransaction = async (req, res) => {
  const transaction = await Transaction.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!transaction) return notFound(res);

  res.json({ success: true, data: { id: transaction.id } });
};
