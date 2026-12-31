import { Trash2 } from "lucide-react";
import { formatCurrency } from "../../utils/format";

export default function BudgetCard({ budget, spent, onDelete }) {
  const percent = Math.round((spent / budget.amount) * 100);

  let status = {
    bar: "bg-emerald-500",
    text: "text-emerald-600",
    label: "On track",
  };
  if (spent > budget.amount) {
    status = {
      bar: "bg-rose-500",
      text: "text-rose-600",
      label: `Over by ${formatCurrency(spent - budget.amount)}`,
    };
  } else if (spent >= budget.amount * 0.8) {
    status = {
      bar: "bg-amber-500",
      text: "text-amber-600",
      label: "Approaching limit",
    };
  }

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex justify-between">
        <h3 className="font-semibold">{budget.category}</h3>
        <button
          onClick={() => onDelete(budget._id)}
          aria-label={`Delete ${budget.category} budget`}
          className="text-slate-400 hover:text-rose-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {formatCurrency(spent)} of {formatCurrency(budget.amount)}
      </p>
      <div className="my-3 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full ${status.bar}`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
      <p className={`text-sm font-medium ${status.text}`}>
        {percent}% used · {status.label}
      </p>
    </div>
  );
}
