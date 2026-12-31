import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { categories } from "../../utils/categories";

const inputStyle =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

export default function AddTransactionModal({ transaction, onClose, onSave }) {
  const [form, setForm] = useState({
    type: transaction?.type ?? "expense",
    description: transaction?.description ?? "",
    amount: transaction?.amount ?? "",
    category: transaction?.category ?? "Food",
    date: transaction?.date ?? new Date().toLocaleDateString("en-CA"),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "type" && { category: categories[value][0] }),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const description = form.description.trim();
    const amount = Number(form.amount);

    if (!description || !(amount > 0) || !form.date) {
      setError("Enter a description, a positive amount and a date.");
      return;
    }

    setError("");
    setSaving(true);
    try {
      await onSave({ ...form, description, amount });
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not save. Is the server running?"
      );
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {transaction ? "Edit" : "Add"} Transaction
          </h2>
          <button onClick={onClose} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <label className="block">
            Type
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
          <label className="block">
            Description
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={100}
              className={inputStyle}
            />
          </label>
          <label className="block">
            Amount (₹)
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              className={inputStyle}
            />
          </label>
          <label className="block">
            Category
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputStyle}
            >
              {categories[form.type].map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="block">
            Date
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className={inputStyle}
            />
          </label>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
