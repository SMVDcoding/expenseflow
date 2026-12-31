import { useState } from "react";
import { useOutletContext } from "react-router";
import TransactionList from "../components/transactions/TransactionList";
import TransactionFilters from "../components/transactions/TransactionFilters";
import EmptyState from "../components/common/EmptyState";

const emptyFilters = { search: "", type: "", category: "", from: "", to: "" };

export default function Transactions() {
  const { transactions, deleteTransaction } = useOutletContext();
  const [filters, setFilters] = useState(emptyFilters);

  const updateFilter = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
      // Changing type clears the old category
      ...(name === "type" && { category: "" }),
    }));
  };

  const { search, type, category, from, to } = filters;
  const query = search.trim().toLowerCase();

  const filtered = transactions.filter(
    (item) =>
      item.description.toLowerCase().includes(query) &&
      (!type || item.type === type) &&
      (!category || item.category === category) &&
      (!from || item.date >= from) &&
      (!to || item.date <= to)
  );

  return (
    <div className="space-y-4">
      <TransactionFilters
        filters={filters}
        onChange={updateFilter}
        onReset={() => setFilters(emptyFilters)}
      />
      {transactions.length > 0 && filtered.length === 0 ? (
        <EmptyState
          title="No matches"
          message="Try changing or resetting the filters."
        />
      ) : (
        <TransactionList transactions={filtered} onDelete={deleteTransaction} />
      )}
    </div>
  );
}
