import { useOutletContext } from "react-router";
import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency, formatDate } from "../../utils/format";

export default function TransactionItem({ transaction, onDelete }) {
  const { editTransaction } = useOutletContext();
  const { _id, type, description, amount, category, date } = transaction;
  const isIncome = type === "income";

  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="truncate font-medium">{description}</p>
        <p className="text-sm text-slate-500">
          {category} · {formatDate(date)}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`font-semibold ${
            isIncome ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(amount)}
        </span>
        <button
          onClick={() => editTransaction(transaction)}
          aria-label={`Edit ${description}`}
          className="text-slate-400 hover:text-indigo-600"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(_id)}
          aria-label={`Delete ${description}`}
          className="text-slate-400 hover:text-rose-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
