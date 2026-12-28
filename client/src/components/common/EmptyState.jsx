export default function EmptyState({ title, message }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-slate-500">{message}</p>
    </div>
  );
}
