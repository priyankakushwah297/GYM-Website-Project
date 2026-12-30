export default function Input({
  label,
  id,
  as = 'input',
  error,
  className = '',
  ...props
}) {
  const Tag = as;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-heading uppercase tracking-[0.14em] text-kiaan-silver"
        >
          {label}
        </label>
      )}
      <Tag
        id={id}
        className={`w-full rounded-sm bg-kiaan-black/90 border border-kiaan-gold-dark/45 px-4 py-3 text-sm text-kiaan-ivory placeholder:text-kiaan-silver/50 transition-colors duration-200 focus:border-kiaan-gold focus:outline-none ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-kiaan-gold">{error}</span>}
    </div>
  );
}
