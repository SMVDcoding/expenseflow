import { useState } from "react";
import { categories } from "../../utils/categories";

const inputStyle =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

export default function BudgetForm({ onSave }) {
  const [category, setCategory] = useState("Overall");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!(Number(amount) >= 1))
      return setError("Enter an amount of at least 1.");
    setError("");
    setSaving(true);
    try {
      await onSave(category, Number(amount));
      setAmount("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the budget.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-3 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3"
    >
      <label>
        Category
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputStyle}
        >
          {["Overall", ...categories.expense].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        Limit (₹)
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={inputStyle}
        />
      </label>
      <button
        disabled={saving}
        className="self-end rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {saving ? "Saving..." : "Set budget"}
      </button>
      {error && <p className="text-sm text-rose-600 md:col-span-3">{error}</p>}
    </form>
  );
}
