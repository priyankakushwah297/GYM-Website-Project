import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { PROGRAMS } from '../../data/studioData';
import { Reveal } from '../common/SectionHeader';
import Button from '../common/Button';

const PROGRAM_ICONS = {
  'strength-training': Dumbbell,
  'muscle-building': Sparkles,
  'weight-loss': Activity,
  'cardio-training': HeartPulse,
  'functional-training': Flame,
  'personal-training': UserCheck,
  'group-fitness': Users,
};

export default function ProgramsSection({ onSelectProgram }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProgram, setModalProgram] = useState(null);

  const current = PROGRAMS[activeIndex];

  useEffect(() => {
    if (modalProgram) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROGRAMS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [modalProgram]);

  useEffect(() => {
    if (!modalProgram) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalProgram]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROGRAMS.length) % PROGRAMS.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROGRAMS.length);
  };

  const sectionHeading = (
    <>
      <div className="mb-3 inline-flex items-center gap-3">
        <span className="h-[1px] w-8 bg-kiaan-gold" />
        <span className="text-xs font-heading uppercase tracking-[0.28em] text-kiaan-gold">
          Training Disciplines · 0{activeIndex + 1} / 0{PROGRAMS.length}
        </span>
      </div>

      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.02] tracking-[0.04em] text-kiaan-ivory uppercase">
        WHERE{' '}
        <span className="text-gold-metallic">PROGRAMS</span>
        <br />
        FORGE STRENGTH
      </h2>
    </>
  );

  return (
    <section
      id="programs"
      className="relative py-14 lg:py-20 bg-kiaan-charcoal/40 border-y border-kiaan-gold-dark/25 overflow-hidden"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Mobile & Tablet Heading above the Image Card */}
        <Reveal className="lg:hidden mb-6">{sectionHeading}</Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Horizontal Auto-Scrolling Carousel with Gold Pill + Dot Indicators */}
          <Reveal className="lg:col-span-6">
            <div className="relative h-[250px] sm:h-[400px] lg:h-[520px] w-full overflow-hidden rounded-xl border border-kiaan-gold-dark/45 bg-kiaan-black shadow-card-dark group">
              <motion.div
                className="flex h-full w-full"
                animate={{ x: `-${activeIndex * 100}%` }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                {PROGRAMS.map((prog) => (
                  <div key={prog.id} className="relative h-full w-full shrink-0">
                    <img
                      src={prog.image}
                      alt={prog.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </motion.div>

              {/* Subtle bottom & top vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kiaan-black/85 via-transparent to-kiaan-black/20" />

              {/* Left / Right Arrow Controls (visible on touch, hover-revealed on desktop) */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous training program"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-kiaan-gold/50 bg-kiaan-black/75 text-kiaan-ivory opacity-90 lg:opacity-0 lg:group-hover:opacity-100 hover:bg-kiaan-gold hover:text-kiaan-black transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next training program"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-kiaan-gold/50 bg-kiaan-black/75 text-kiaan-ivory opacity-90 lg:opacity-0 lg:group-hover:opacity-100 hover:bg-kiaan-gold hover:text-kiaan-black transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Bottom-Center Carousel Dots (Gold Elongated Pill Active) */}
              <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 z-10">
                {PROGRAMS.map((prog, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${prog.name}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-7 bg-kiaan-gold shadow-gold-glow'
                          : 'w-2 bg-kiaan-ivory/45 hover:bg-kiaan-ivory/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* RIGHT COLUMN: Bold Editorial Heading + Active Program Copy + Gold Icon Feature List */}
          <div className="lg:col-span-6">
            <Reveal className="hidden lg:block">{sectionHeading}</Reveal>

            {/* Active Program Details synced with Carousel */}
            <div className="lg:mt-5 min-h-[140px] border-l-2 border-kiaan-gold/70 pl-4 sm:pl-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-heading uppercase tracking-[0.18em] text-kiaan-silver">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-kiaan-gold" />
                      {current.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 text-kiaan-gold" />
                      {current.intensity}
                    </span>
                  </div>

                  <h3 className="mt-2 font-heading text-xl sm:text-2xl uppercase tracking-wide text-kiaan-ivory">
                    {current.name}
                  </h3>

                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-kiaan-silver">
                    {current.shortDesc}
                  </p>

                  <button
                    type="button"
                    onClick={() => setModalProgram(current)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold hover:text-kiaan-ivory transition-colors"
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Gold-Icon Program List (matching reference video format) */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROGRAMS.map((program, idx) => {
                const Icon = PROGRAM_ICONS[program.id] || Dumbbell;
                const selected = idx === activeIndex;
                return (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex items-center justify-between gap-3 rounded-sm border px-3 py-2.5 text-left transition-all duration-200 ${
                      selected
                        ? 'border-kiaan-gold bg-kiaan-gold/10 shadow-gold-soft'
                        : 'border-kiaan-gold-dark/30 bg-kiaan-black/55 hover:border-kiaan-gold/60 hover:bg-kiaan-black/80'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          selected
                            ? 'border-kiaan-gold bg-kiaan-gold text-kiaan-black'
                            : 'border-kiaan-gold/50 bg-kiaan-gold/10 text-kiaan-gold group-hover:border-kiaan-gold'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs font-heading uppercase tracking-[0.14em] ${
                            selected ? 'text-kiaan-gold' : 'text-kiaan-ivory'
                          }`}
                        >
                          {program.name}
                        </p>
                        <p className="truncate text-[10px] uppercase tracking-wider text-kiaan-silver">
                          {program.duration} · {program.category}
                        </p>
                      </div>
                    </div>

                    <span className="text-[11px] font-heading text-kiaan-gold/70 shrink-0">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {modalProgram && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={modalProgram.name}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProgram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-kiaan-black/90 p-3 sm:p-4 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-sm border border-kiaan-gold/60 bg-kiaan-charcoal shadow-card-dark"
            >
              <div className="relative h-44 sm:h-56 shrink-0">
                <img
                  src={modalProgram.image}
                  alt={modalProgram.alt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kiaan-charcoal via-kiaan-black/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setModalProgram(null)}
                  aria-label="Close program details"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-sm border border-kiaan-gold/50 bg-kiaan-black/85 text-kiaan-ivory hover:text-kiaan-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-heading uppercase tracking-[0.24em] text-kiaan-gold">
                  {modalProgram.category} · {modalProgram.duration}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide text-kiaan-ivory">
                  {modalProgram.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-kiaan-silver">
                  {modalProgram.shortDesc}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {modalProgram.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2.5 text-sm text-kiaan-ivory"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-kiaan-gold" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Button
                    className="w-full sm:w-auto"
                    onClick={() => {
                      const name = modalProgram.name;
                      setModalProgram(null);
                      onSelectProgram?.(name);
                      document
                        .querySelector('#contact')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Enquire About This Program
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={() => setModalProgram(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
