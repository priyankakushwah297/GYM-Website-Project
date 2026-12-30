import { useEffect, useState } from 'react';
import { Activity, ArrowLeftRight, CheckCircle2, Play, Sparkles } from 'lucide-react';
import inbodyScannerImg from '../../assets/images/inbody-scanner.jpg';
import beforeImg from '../../assets/images/transformation-before.jpg';
import afterImg from '../../assets/images/transformation-after.jpg';
import { INBODY_METRICS } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';
import Button from '../common/Button';

const SEQUENCE_STEPS = [
  {
    step: '01',
    label: 'Before · Day 01',
    title: 'Starting Baseline',
    detail: 'Initial floor assessment & InBody composition benchmark.',
  },
  {
    step: '02',
    label: 'Process · Discipline',
    title: 'Build Muscle',
    detail: 'Progressive strength work paired with consistent tracking.',
  },
  {
    step: '03',
    label: 'After · Result',
    title: 'Stay Healthy & Live Better',
    detail: 'Visible strength, lean muscle definition, and confidence.',
  },
];

export default function TransformationSection() {
  const [sliderPos, setSliderPos] = useState(82);
  const [autoAnimate, setAutoAnimate] = useState(() => {
    try {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!autoAnimate) return undefined;

    let rafId;
    const start = performance.now();
    // Smooth sequence: Before (86%) -> After (14%) -> Before (86%) over 5.2s
    const cycleMs = 5200;

    const tick = (now) => {
      const elapsed = (now - start) % cycleMs;
      const t = elapsed / cycleMs;
      // Cosine ease ping-pong starting at Before (86%) -> After (14%) -> Before (86%)
      const wave = 0.5 + 0.5 * Math.cos(t * Math.PI * 2);
      const nextPos = 14 + wave * 72;
      setSliderPos(nextPos);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoAnimate]);

  const handleManualSlide = (value) => {
    setAutoAnimate(false);
    setSliderPos(value);
  };

  const activePhase = sliderPos >= 60 ? 0 : sliderPos <= 35 ? 2 : 1;

  return (
    <section className="relative py-16 lg:py-20 bg-kiaan-charcoal/40 border-y border-kiaan-gold-dark/25 overflow-hidden">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          eyebrow="Body Transformation & Diagnostics"
          title="YOUR ONLY COMPETITION"
          highlight="IS YOURSELF."
          subtitle="Real transformation is tracked with precision. Pair disciplined training with our on-floor InBody diagnostics station to monitor muscle gain, body fat percentage, and metabolic progress."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Real KIAAN InBody Diagnostics Spotlight */}
          <Reveal className="lg:col-span-6">
            <div className="kiaan-card h-full rounded-sm overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 relative bg-kiaan-black min-h-[280px]">
                <img
                  src={inbodyScannerImg}
                  alt="InBody Body Composition Analyzer at KIAAN Fitness Studio"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3 rounded-sm border border-kiaan-gold/70 bg-kiaan-black/85 px-2.5 py-1 text-[10px] font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                  Verified Studio Equipment
                </div>
              </div>

              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    <Activity className="h-4 w-4" />
                    Track • Analyze • Achieve
                  </div>
                  <h3 className="mt-2 font-heading text-xl uppercase tracking-wide text-kiaan-ivory">
                    InBody Biometric Tracking
                  </h3>
                  <p className="mt-2 text-sm text-kiaan-silver leading-relaxed">
                    Every member can benchmark body composition right inside KIAAN
                    Fitness Studio—replacing guesswork with measurable checkpoints.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {INBODY_METRICS.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-center gap-2 text-xs sm:text-sm text-kiaan-ivory"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-kiaan-gold" />
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    Book Assessment Visit
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Member Transformation Showcase with Restored Before/After Comparison Animation */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="kiaan-card h-full rounded-sm p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                  <Sparkles className="h-4 w-4" />
                  Member Transformation Showcase
                </span>
                <button
                  type="button"
                  onClick={() => setAutoAnimate((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[10px] font-heading uppercase tracking-[0.18em] transition-colors ${
                    autoAnimate
                      ? 'border-kiaan-gold bg-kiaan-gold text-kiaan-black font-semibold'
                      : 'border-kiaan-gold/55 bg-kiaan-black text-kiaan-gold hover:bg-kiaan-gold/10'
                  }`}
                >
                  <Play className="h-3 w-3 fill-current" />
                  {autoAnimate ? 'Auto Sequence On' : 'Resume Auto'}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-stretch flex-1">
                {/* Separated Before & After Images in Interactive Comparison Slider */}
                <div className="w-full max-w-[320px] sm:max-w-none sm:w-[55%] shrink-0">
                  <div className="relative w-full aspect-[660/790] overflow-hidden rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-black select-none">
                    {/* Base Layer: AFTER individual image */}
                    <img
                      src={afterImg}
                      alt="Member After transformation at KIAAN Fitness Studio"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain"
                    />

                    {/* Top Clipped Layer: BEFORE individual image */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                    >
                      <img
                        src={beforeImg}
                        alt="Member Before transformation at KIAAN Fitness Studio"
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {/* Gold Vertical Divider Line & Handle */}
                    <div
                      className="pointer-events-none absolute inset-y-0 w-[2px] bg-kiaan-gold shadow-gold-glow"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-kiaan-gold bg-kiaan-black text-kiaan-gold shadow-gold-soft">
                        <ArrowLeftRight className="h-4 w-4" />
                      </div>
                    </div>

                    <input
                      type="range"
                      min="5"
                      max="95"
                      value={Math.round(sliderPos)}
                      onChange={(e) => handleManualSlide(Number(e.target.value))}
                      aria-label="Before and after transformation comparison slider"
                      className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                    />
                  </div>
                </div>

                {/* Sequence Steps & Quick Controls */}
                <div className="flex-1 flex flex-col justify-between gap-4 w-full">
                  <div className="space-y-2.5">
                    {SEQUENCE_STEPS.map((item, idx) => {
                      const active = activePhase === idx;
                      return (
                        <div
                          key={item.step}
                          className={`rounded-sm border p-3 transition-colors duration-300 ${
                            active
                              ? 'border-kiaan-gold bg-kiaan-gold/10'
                              : 'border-kiaan-gold-dark/30 bg-kiaan-black/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                              {item.label}
                            </span>
                            <span className="text-[10px] font-heading text-kiaan-silver">
                              {item.step}
                            </span>
                          </div>
                          <p className="mt-1 font-heading text-sm uppercase tracking-wider text-kiaan-ivory">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-kiaan-silver">
                            {item.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick View Buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleManualSlide(92)}
                      className="rounded-sm border border-kiaan-gold-dark/55 bg-kiaan-black px-2 py-2 text-[11px] font-heading uppercase tracking-wider text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => handleManualSlide(50)}
                      className="rounded-sm border border-kiaan-gold-dark/55 bg-kiaan-black px-2 py-2 text-[11px] font-heading uppercase tracking-wider text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                    >
                      50 / 50
                    </button>
                    <button
                      type="button"
                      onClick={() => handleManualSlide(8)}
                      className="rounded-sm border border-kiaan-gold-dark/55 bg-kiaan-black px-2 py-2 text-[11px] font-heading uppercase tracking-wider text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                    >
                      After
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-kiaan-gold-dark/25 pt-3.5 text-xs text-kiaan-silver">
                <span>Drag the gold divider or watch the Before → After sequence.</span>
                <span className="font-heading uppercase tracking-wider text-kiaan-gold">
                  Build Muscle • Stay Healthy
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
