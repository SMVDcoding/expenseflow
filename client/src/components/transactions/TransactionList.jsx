import TransactionItem from "./TransactionItem";
import EmptyState from "../common/EmptyState";

export default function TransactionList({ transactions, onDelete, limit }) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No transactions"
        message="Add your first one to get started."
      />
    );
  }

  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
  const visible = limit ? sorted.slice(0, limit) : sorted;

  return (
    <ul className="divide-y divide-slate-100 rounded-2xl bg-white px-5 shadow-sm">
      {visible.map((transaction) => (
        <TransactionItem
          key={transaction._id}
          transaction={transaction}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
