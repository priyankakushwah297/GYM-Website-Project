import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && items?.[activeIndex];
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || 'Facility image preview'}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-kiaan-black/95 p-3 sm:p-8 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-heading uppercase tracking-[0.22em] text-kiaan-gold">
                  {current.category || current.tag || 'KIAAN FITNESS STUDIO'}
                </p>
                <h3 className="font-heading text-lg sm:text-xl uppercase tracking-wider text-kiaan-ivory">
                  {current.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-charcoal text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-sm border border-kiaan-gold-dark/50 bg-kiaan-charcoal">
              <img
                src={current.image}
                alt={current.alt || current.title}
                className="max-h-[74vh] w-full object-contain bg-kiaan-black"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-sm border border-kiaan-gold/50 bg-kiaan-black/80 text-kiaan-ivory hover:bg-kiaan-gold hover:text-kiaan-black transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-sm border border-kiaan-gold/50 bg-kiaan-black/80 text-kiaan-ivory hover:bg-kiaan-gold hover:text-kiaan-black transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {current.description && (
              <p className="mt-3 text-sm text-kiaan-silver">{current.description}</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
