import { formatCurrency } from "../../utils/format";

export default function SummaryCard({ title, amount, icon: Icon, color }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="mt-1 text-2xl font-bold">{formatCurrency(amount)}</p>
      </div>
      <div className={`rounded-xl p-3 ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  );
}
