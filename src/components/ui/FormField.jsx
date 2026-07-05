export default function FormField({ label, required = false, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white">
        {label}
        {required && ' *'}
      </label>

      {children}
    </div>
  );
}
