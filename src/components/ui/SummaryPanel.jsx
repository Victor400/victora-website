export default function SummaryPanel({ title, children }) {
  return (
    <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/15 p-6 shadow-lg shadow-cyan-900/20">
      {title && <h3 className="mb-6 text-xl font-bold text-white">{title}</h3>}

      {children}
    </div>
  );
}
