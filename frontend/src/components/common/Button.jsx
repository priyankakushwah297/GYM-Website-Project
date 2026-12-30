export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-heading uppercase tracking-[0.14em] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kiaan-gold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const variants = {
    primary:
      'border border-kiaan-gold bg-kiaan-gold text-kiaan-black hover:bg-[#e5c24f] hover:border-[#e5c24f] hover:shadow-gold-glow active:scale-[0.98]',
    outline:
      'border border-kiaan-gold/70 text-kiaan-ivory bg-transparent hover:bg-kiaan-gold/10 hover:border-kiaan-gold hover:text-kiaan-gold hover:shadow-gold-soft',
    ghost:
      'text-kiaan-silver hover:text-kiaan-gold bg-transparent',
    dark:
      'bg-kiaan-charcoal text-kiaan-ivory border border-kiaan-gold-dark/60 hover:border-kiaan-gold hover:text-kiaan-gold',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs rounded-sm min-h-[36px]',
    md: 'px-6 py-3 text-sm rounded-sm min-h-[44px]',
    lg: 'px-8 py-4 text-sm md:text-base rounded-sm min-h-[48px]',
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant] || variants.primary} ${
        sizes[size] || sizes.md
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
