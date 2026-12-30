import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND } from '../../data/studioData';
import { SPLASH_STORAGE_KEY } from '../../utils/constants';

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const seen = sessionStorage.getItem(SPLASH_STORAGE_KEY);
      return !reduced && !seen;
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
    } catch {
      // ignore storage failure
    }
    setVisible(false);
    onComplete?.();
  };

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 2300;
    let rafId;

    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    const timer = setTimeout(dismiss, 2550);

    return () => {
      document.body.style.overflow = prevOverflow;
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="KIAAN Fitness Studio intro animation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000] px-6 overflow-hidden"
        >
          {/* Ambient radial gold glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.35, scale: 1.1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[380px] w-[640px] rounded-full bg-kiaan-gold/15 blur-[110px]"
          />

          <button
            type="button"
            onClick={dismiss}
            className="absolute right-5 top-5 sm:right-8 sm:top-8 rounded-sm border border-kiaan-gold-dark/50 px-3.5 py-1.5 text-[11px] font-heading uppercase tracking-[0.22em] text-kiaan-silver hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
          >
            Skip Intro
          </button>

          <div className="relative flex flex-col items-center text-center max-w-xl w-full">
            {/* Original KIAAN logo with metallic gold light sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, filter: 'brightness(0.75)' }}
              animate={{ opacity: 1, scale: 1, filter: 'brightness(1)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-sm"
            >
              <img
                src={BRAND.logo}
                alt="KIAAN FITNESS STUDIO"
                className="w-[190px] sm:w-[250px] md:w-[300px] h-auto object-contain select-none"
              />
              {/* Gold light sweep overlay */}
              <motion.div
                aria-hidden="true"
                initial={{ x: '-120%' }}
                animate={{ x: '140%' }}
                transition={{ delay: 0.35, duration: 1.15, ease: [0.4, 0, 0.2, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-kiaan-gold/40 to-transparent mix-blend-screen"
              />
            </motion.div>

            {/* Studio tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.65 }}
              className="mt-5 font-heading text-xs sm:text-sm uppercase tracking-[0.42em] text-kiaan-ivory/85"
            >
              {BRAND.tagline}
            </motion.p>

            {/* Minimal gold progress indicator */}
            <div className="mt-8 w-52 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-kiaan-charcoal">
                <div
                  className="h-full bg-gradient-to-r from-kiaan-gold-dark via-kiaan-gold to-kiaan-ivory transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] font-heading uppercase tracking-[0.25em] text-kiaan-silver">
                <span>Initializing Experience</span>
                <span className="text-kiaan-gold">{Math.round(progress)}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
