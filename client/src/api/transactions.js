import api from "./axios";

export const fetchTransactions = async () => {
  const res = await api.get("/transactions");
  return res.data.data.transactions;
};

export const createTransaction = async (details) => {
  const res = await api.post("/transactions", details);
  return res.data.data.transaction;
};

export const removeTransaction = (id) => api.delete(`/transactions/${id}`);

export const updateTransaction = async (id, details) => {
  const res = await api.put(`/transactions/${id}`, details);
  return res.data.data.transaction;
};
