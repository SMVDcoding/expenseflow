import api from "./axios";

export const fetchBudgets = async (month) => {
  const res = await api.get("/budgets", { params: { month } });
  return res.data.data.budgets;
};

export const createBudget = async (details) => {
  const res = await api.post("/budgets", details);
  return res.data.data.budget;
};

export const updateBudget = async (id, details) => {
  const res = await api.put(`/budgets/${id}`, details);
  return res.data.data.budget;
};

export const removeBudget = (id) => api.delete(`/budgets/${id}`);
