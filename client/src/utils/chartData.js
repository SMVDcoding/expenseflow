export const getMonthlyData = (transactions) => {
  const months = {};

  transactions.forEach(({ date, type, amount }) => {
    const key = date.slice(0, 7); // "2026-12"
    if (!months[key]) months[key] = { key, income: 0, expense: 0 };
    months[key][type] += amount;
  });

  return Object.values(months)
    .sort((a, b) => a.key.localeCompare(b.key))
    .slice(-6)
    .map((item) => ({
      ...item,
      month: new Date(`${item.key}-01T00:00:00`).toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      }),
    }));
};

const colors = {
  Food: "#6366f1",
  Shopping: "#ec4899",
  Transportation: "#f59e0b",
  Entertainment: "#8b5cf6",
  Healthcare: "#ef4444",
  Education: "#10b981",
  Bills: "#0ea5e9",
  Others: "#64748b",
};

export const getCategoryData = (transactions) => {
  const totals = {};

  transactions
    .filter((item) => item.type === "expense")
    .forEach(({ category, amount }) => {
      totals[category] = (totals[category] || 0) + amount;
    });

  return Object.entries(totals).map(([name, value]) => ({
    name,
    value,
    fill: colors[name],
  }));
};
