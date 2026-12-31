import { categories } from "../../utils/categories";

const inputStyle =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

export default function TransactionFilters({ filters, onChange, onReset }) {
  const options = filters.type
    ? categories[filters.type]
    : [...new Set([...categories.expense, ...categories.income])];

  const handleChange = (e) => onChange(e.target.name, e.target.value);

  return (
    <div className="grid gap-3 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3">
      <label>
        Search
        <input
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Description"
          className={inputStyle}
        />
      </label>
      <label>
        Type
        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className={inputStyle}
        >
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>
      <label>
        Category
        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className={inputStyle}
        >
          <option value="">All categories</option>
          {options.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        From
        <input
          name="from"
          type="date"
          value={filters.from}
          onChange={handleChange}
          className={inputStyle}
        />
      </label>
      <label>
        To
        <input
          name="to"
          type="date"
          value={filters.to}
          onChange={handleChange}
          className={inputStyle}
        />
      </label>
      <button
        onClick={onReset}
        className="self-end rounded-lg border border-slate-300 px-3 py-2 font-medium hover:bg-slate-100"
      >
        Reset filters
      </button>
    </div>
  );
}
