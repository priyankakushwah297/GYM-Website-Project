import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Play } from 'lucide-react';
import { BRAND, HERO_MEDIA, STUDIO_METRICS } from '../../data/studioData';
import Button from '../common/Button';

const MARQUEE_ITEMS = [
  'STRENGTH',
  'CARDIO',
  'HYPERTROPHY',
  'DISCIPLINE',
  'FUNCTIONAL',
  'INBODY',
  'WEIGHT LOSS',
  'PERFORMANCE',
  'ENDURANCE',
  'TRANSFORMATION',
];

function AnimatedCounter({ value, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepMs = 20;
    const increment = value / (duration / stepMs);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepMs);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection({ onJoinClick }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], ['0%', '18%']);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_MEDIA.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:h-[100dvh] lg:min-h-[600px] flex flex-col justify-between overflow-hidden bg-kiaan-black pt-20 lg:pt-[72px]"
    >
      {/* Full-screen Parallax Gym Photography */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-12 -bottom-12"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_MEDIA[activeSlide].id}
            src={HERO_MEDIA[activeSlide].image}
            alt={HERO_MEDIA[activeSlide].alt}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.56, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Cinematic dark + gold atmosphere overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-kiaan-black via-kiaan-black/82 to-kiaan-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-kiaan-black via-transparent to-kiaan-black/75" />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-kiaan-gold/12 blur-[130px]"
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-10 xl:px-12 py-5 sm:py-6 lg:py-4">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 rounded-sm border border-kiaan-gold/45 bg-kiaan-black/70 px-3.5 py-1 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-kiaan-gold animate-pulse" />
            <span className="text-[11px] font-heading uppercase tracking-[0.26em] text-kiaan-gold">
              {BRAND.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 sm:mt-4 font-display text-[2rem] sm:text-5xl lg:text-[clamp(2.5rem,5.4vh,3.6rem)] leading-[0.96] tracking-[0.03em] text-kiaan-ivory uppercase"
          >
            BUILT THROUGH{' '}
            <span className="text-discipline-glass">DISCIPLINE.</span>
            <br />
            DEFINED BY{' '}
            <span className="relative inline-block text-kiaan-ivory">
              STRENGTH.
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-kiaan-gold via-kiaan-ivory to-kiaan-gold-dark"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.65 }}
            className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-kiaan-ivory/85"
          >
            Your journey to strength, confidence and transformation starts here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.65 }}
            className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-3.5"
          >
            <Button
              size="md"
              onClick={() =>
                onJoinClick ? onJoinClick() : scrollToSection('#membership')
              }
            >
              Join Now
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="md"
              variant="outline"
              onClick={() => scrollToSection('#facilities')}
            >
              <Play className="h-4 w-4 fill-current" />
              Explore Our Gym
            </Button>
          </motion.div>

          {/* Zone Preview Switcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5"
          >
            <span className="text-[11px] font-heading uppercase tracking-[0.22em] text-kiaan-silver mr-1">
              Real Studio Floor:
            </span>
            {HERO_MEDIA.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`rounded-sm border px-2.5 py-1 text-[11px] font-heading uppercase tracking-[0.15em] transition-all ${
                  activeSlide === idx
                    ? 'border-kiaan-gold bg-kiaan-gold/15 text-kiaan-gold'
                    : 'border-kiaan-charcoal bg-kiaan-black/70 text-kiaan-silver hover:border-kiaan-gold-dark hover:text-kiaan-ivory'
                }`}
              >
                0{idx + 1} · {slide.caption}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Metrics Bar & Scroll Cue */}
      <div className="relative z-10 border-t border-kiaan-gold-dark/35 bg-kiaan-black/85 backdrop-blur-md">
        <div className="mx-auto flex w-full flex-col lg:flex-row lg:items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 xl:px-12 py-3 sm:py-3.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 flex-1">
            {STUDIO_METRICS.map((item) => (
              <div key={item.id} className="min-w-0 border-l border-kiaan-gold-dark/50 pl-2.5 sm:pl-3">
                <p className="font-display text-xl sm:text-2xl tracking-wider text-kiaan-gold leading-none">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-1 text-[10px] sm:text-[11px] font-heading uppercase tracking-[0.12em] sm:tracking-[0.14em] text-kiaan-ivory">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[10px] text-kiaan-silver hidden xl:block line-clamp-1">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            aria-label="Scroll to About KIAAN section"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.22em] text-kiaan-gold hover:text-kiaan-ivory transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </button>
        </div>

        {/* Continuous Horizontal Marquee Ticker Strip (matching reference animation) */}
        <div
          aria-label="KIAAN Fitness Studio training disciplines"
          className="border-t border-kiaan-gold-dark/30 bg-kiaan-black/90 py-2 overflow-hidden"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          <div className="kiaan-marquee-track items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex items-center gap-5 sm:gap-7 pr-5 sm:pr-7 shrink-0"
              >
                {MARQUEE_ITEMS.map((word, idx) => {
                  const isSolid = idx % 2 === 1;
                  const isSolidDot = idx % 2 === 1;
                  return (
                    <div
                      key={`${dup}-${word}`}
                      className="flex items-center gap-5 sm:gap-7 shrink-0"
                    >
                      <span
                        className={`font-display text-lg sm:text-xl tracking-[0.14em] uppercase select-none ${
                          isSolid ? 'text-kiaan-gold' : 'kiaan-marquee-outline'
                        }`}
                      >
                        {word}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                          isSolidDot
                            ? 'bg-kiaan-gold'
                            : 'border border-kiaan-gold/75 bg-transparent'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
