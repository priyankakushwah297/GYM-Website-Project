import { motion } from 'framer-motion';

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';
  return (
    <Reveal
      className={`${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-4xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-2.5 inline-flex items-center gap-3 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="h-[1px] w-7 bg-kiaan-gold" />
          <span className="text-[11px] font-heading uppercase tracking-[0.26em] text-kiaan-gold">
            {eyebrow}
          </span>
          {centered && <span className="h-[1px] w-7 bg-kiaan-gold" />}
        </div>
      )}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-[0.04em] leading-[1.02] text-kiaan-ivory uppercase">
        {title}{' '}
        {highlight && <span className="text-gold-metallic">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-kiaan-silver">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
