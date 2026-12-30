import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Expand } from 'lucide-react';
import { FACILITIES } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';

export default function FacilitiesSection({ onOpenLightbox }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = FACILITIES[selectedIdx];

  return (
    <section id="facilities" className="relative py-16 lg:py-20 bg-kiaan-black">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          eyebrow="Inside KIAAN Fitness Studio"
          title="REAL FLOOR."
          highlight="REAL EQUIPMENT."
          subtitle="Explore authentic training zones inside KIAAN Fitness Studio—from our free-weight floor and plate-loaded racks to the CONQUER cardio bay and InBody diagnostics corner."
        />

        {/* Zone Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {FACILITIES.map((zone, idx) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-sm border px-4 py-2 text-xs font-heading uppercase tracking-[0.16em] transition-all ${
                selectedIdx === idx
                  ? 'border-kiaan-gold bg-kiaan-gold text-kiaan-black font-semibold shadow-gold-soft'
                  : 'border-kiaan-gold-dark/45 bg-kiaan-charcoal text-kiaan-silver hover:border-kiaan-gold hover:text-kiaan-ivory'
              }`}
            >
              0{idx + 1} · {zone.tag}
            </button>
          ))}
        </div>

        {/* Main Cinematic Spotlight */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8">
            <div className="relative h-[240px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-sm border border-kiaan-gold-dark/55 bg-kiaan-charcoal group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-kiaan-black/85 via-transparent to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={() => onOpenLightbox?.(FACILITIES, selectedIdx)}
                aria-label={`Expand ${active.title}`}
                className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-sm border border-kiaan-gold/70 bg-kiaan-black/85 px-3.5 py-2 text-xs font-heading uppercase tracking-[0.16em] text-kiaan-gold hover:bg-kiaan-gold hover:text-kiaan-black transition-colors"
              >
                <Expand className="h-3.5 w-3.5" />
                Fullscreen
              </button>

              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="text-[11px] font-heading uppercase tracking-[0.24em] text-kiaan-gold">
                    {active.tag}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-kiaan-ivory">
                    {active.title}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between rounded-sm border border-kiaan-gold-dark/45 bg-kiaan-charcoal p-5 sm:p-8">
            <div>
              <span className="text-xs font-heading uppercase tracking-[0.24em] text-kiaan-gold">
                Zone 0{selectedIdx + 1} / 0{FACILITIES.length}
              </span>
              <h3 className="mt-2 font-heading text-xl uppercase tracking-wide text-kiaan-ivory">
                {active.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-kiaan-silver">
                {active.description}
              </p>

              <div className="mt-6 space-y-3 border-t border-kiaan-gold-dark/30 pt-5">
                {active.highlights.map((hl) => (
                  <div key={hl} className="flex items-center gap-3 text-sm text-kiaan-ivory">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-kiaan-gold/15 border border-kiaan-gold/50 text-kiaan-gold">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {hl}
                  </div>
                ))}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-8 grid grid-cols-5 gap-2">
              {FACILITIES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`View ${item.title}`}
                  className={`overflow-hidden rounded-sm border-2 transition-all ${
                    selectedIdx === idx
                      ? 'border-kiaan-gold scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-12 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* All Real Zones Overview Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FACILITIES.map((zone, idx) => (
            <Reveal key={zone.id} delay={idx * 0.04}>
              <button
                type="button"
                onClick={() => onOpenLightbox?.(FACILITIES, idx)}
                className="kiaan-card group w-full text-left overflow-hidden rounded-sm"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-kiaan-black/80 via-transparent to-transparent" />
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    {zone.tag}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-kiaan-ivory line-clamp-1">
                    {zone.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
