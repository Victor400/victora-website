export default function StatusPill({ children, colour = 'cyan' }) {
  const colours = {
    cyan: 'bg-cyan-400 text-slate-950',
    green: 'bg-green-400 text-slate-950',
    amber: 'bg-amber-400 text-slate-950',
    red: 'bg-red-500 text-white',
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${colours[colour]}`}
    >
      {children}
    </span>
  );
}
