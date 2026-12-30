export default function Loader({ label = 'Loading...' }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="flex flex-col items-center justify-center gap-3 py-10 text-kiaan-silver"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-kiaan-gold-dark/30 border-t-kiaan-gold" />
      <span className="text-xs font-heading uppercase tracking-[0.2em]">
        {label}
      </span>
    </div>
  );
}
