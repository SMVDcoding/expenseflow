import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import BudgetForm from "../components/budgets/BudgetForm";
import BudgetCard from "../components/budgets/BudgetCard";
import EmptyState from "../components/common/EmptyState";
import {
  fetchBudgets,
  createBudget,
  updateBudget,
  removeBudget,
} from "../api/budgets";

// 11 past months, this month and 2 future months
const today = new Date();
const months = Array.from({ length: 14 }, (_, i) => {
  const date = new Date(today.getFullYear(), today.getMonth() + 2 - i, 1);
  return {
    value: date.toLocaleDateString("en-CA").slice(0, 7),
    label: date.toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
  };
});

function MonthBudgets({ month }) {
  const { transactions } = useOutletContext();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    fetchBudgets(month)
      .then((data) => !ignore && setBudgets(data))
      .catch(
        () => !ignore && setError("Could not load budgets. Refresh to retry.")
      )
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [month]);

  const saveBudget = async (category, amount) => {
    const existing = budgets.find((item) => item.category === category);
    const saved = existing
      ? await updateBudget(existing._id, { amount })
      : await createBudget({ month, category, amount });
    setBudgets((previous) => [
      ...previous.filter((item) => item._id !== saved._id),
      saved,
    ]);
  };

  const deleteBudget = async (id) => {
    if (!window.confirm("Delete this budget?")) return;
    try {
      await removeBudget(id);
      setBudgets((previous) => previous.filter((item) => item._id !== id));
    } catch {
      setError("Could not delete the budget.");
    }
  };

  const spentFor = (category) =>
    transactions
      .filter(
        (item) =>
          item.type === "expense" &&
          item.date.startsWith(month) &&
          (category === "Overall" || item.category === category)
      )
      .reduce((sum, item) => sum + item.amount, 0);

  if (loading) return <p className="text-slate-500">Loading budgets...</p>;

  return (
    <div className="space-y-4">
      <BudgetForm onSave={saveBudget} />
      {error && <p className="text-rose-600">{error}</p>}
      {budgets.length === 0 ? (
        <EmptyState
          title="No budgets"
          message="Set a limit for this month above."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {budgets.map((budget) => (
            <BudgetCard
              key={budget._id}
              budget={budget}
              spent={spentFor(budget.category)}
              onDelete={deleteBudget}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Budgets() {
  const [month, setMonth] = useState(months[2].value);

  return (
    <div className="space-y-4">
      <label className="block">
        Month{" "}
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2"
        >
          {months.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <MonthBudgets key={month} month={month} />
    </div>
  );
}
