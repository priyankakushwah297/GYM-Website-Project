import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/studioData';
import { SectionHeader } from '../common/SectionHeader';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="relative py-16 lg:py-20 bg-kiaan-black border-t border-kiaan-gold-dark/25">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          align="center"
          eyebrow="Member Voices"
          title="COMMUNITY"
          highlight="FEEDBACK"
          subtitle="Verified member testimonial slots—ready to display authentic feedback and verified ratings once provided by studio members."
        />

        <div className="mt-12 relative rounded-sm border border-kiaan-gold-dark/55 bg-kiaan-charcoal p-7 sm:p-12 shadow-card-dark">
          <Quote className="h-10 w-10 text-kiaan-gold/40" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-4"
            >
              <p className="text-base sm:text-xl leading-relaxed text-kiaan-ivory font-light">
                “{current.quote}”
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-kiaan-gold-dark/30 pt-6">
                <div>
                  <p className="font-heading text-base uppercase tracking-wider text-kiaan-gold">
                    {current.memberName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-kiaan-silver">
                    {current.track}
                    {current.isPlaceholder ? ' · Editable Verified Feedback Slot' : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-black text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-black text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Select testimonial ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  index === idx ? 'w-8 bg-kiaan-gold' : 'w-3 bg-kiaan-gold-dark/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
