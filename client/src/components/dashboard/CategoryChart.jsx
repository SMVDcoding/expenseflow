import { ResponsiveContainer, PieChart, Pie, Tooltip, Legend } from "recharts";
import { formatCurrency } from "../../utils/format";

export default function CategoryChart({ data }) {
  return (
    <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-semibold">Expenses by Category (All Time)</h2>
      {data.length === 0 ? (
        <p className="text-slate-500">No expenses yet.</p>
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="55%"
                outerRadius="80%"
              />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
