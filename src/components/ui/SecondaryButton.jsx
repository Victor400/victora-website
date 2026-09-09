export default function SecondaryButton({
  children,
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
