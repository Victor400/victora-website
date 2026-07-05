export default function EmptyState({ message }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/30 bg-white/5 p-6 text-center text-sm text-slate-300">
      {message}
    </div>
  );
}
