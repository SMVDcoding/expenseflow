import Budget from "../models/Budget.js";

const fields = ["month", "category", "amount"];

const pickFields = (body = {}) =>
  Object.fromEntries(
    fields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  );

const notFound = (res) =>
  res.status(404).json({ success: false, message: "Budget not found" });

export const getBudgets = async (req, res) => {
  const filter = { user: req.user._id };
  const { month } = req.query;
  if (typeof month === "string") filter.month = month;

  const budgets = await Budget.find(filter).sort({ month: -1, category: 1 });
  res.json({ success: true, data: { budgets } });
};

export const createBudget = async (req, res) => {
  const budget = await Budget.create({
    ...pickFields(req.body),
    user: req.user._id,
  });
  res.status(201).json({ success: true, data: { budget } });
};

export const updateBudget = async (req, res) => {
  const budget = await Budget.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!budget) return notFound(res);

  budget.set(pickFields(req.body));
  await budget.save();
  res.json({ success: true, data: { budget } });
};

export const deleteBudget = async (req, res) => {
  const budget = await Budget.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!budget) return notFound(res);

  res.json({ success: true, data: { id: budget.id } });
};
