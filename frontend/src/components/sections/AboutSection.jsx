import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import strengthFloorImg from '../../assets/images/strength-floor.jpg';
import racksCablesImg from '../../assets/images/racks-cables.jpg';
import treadmillAthleteImg from '../../assets/images/treadmill-athlete.jpg';
import { ABOUT_HIGHLIGHTS, BRAND } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';
import Button from '../common/Button';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-14 lg:py-20 bg-kiaan-black overflow-hidden">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Balanced Multi-Photo Studio Collage (eliminates top/bottom empty space) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <Reveal>
              <div className="kiaan-card overflow-hidden rounded-sm p-2">
                <div className="relative overflow-hidden rounded-sm">
                  <motion.img
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6 }}
                    src={strengthFloorImg}
                    alt="KIAAN Fitness Studio main gym floor with dumbbell rack and weight stations"
                    loading="lazy"
                    className="w-full h-[230px] sm:h-[290px] lg:h-[310px] object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kiaan-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-heading uppercase tracking-[0.2em]">
                    <span className="text-kiaan-ivory">KIAAN Main Training Floor</span>
                    <span className="text-kiaan-gold">Strength & Free Weights</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <Reveal delay={0.1} className="sm:col-span-7">
                <div className="kiaan-card h-full overflow-hidden rounded-sm p-2">
                  <div className="relative overflow-hidden rounded-sm h-[175px] sm:h-[195px]">
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.6 }}
                      src={racksCablesImg}
                      alt="Power racks and cable machines inside KIAAN Fitness Studio"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kiaan-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-[10px] font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                      Racks & Cable Zone
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.16} className="sm:col-span-5">
                <div className="kiaan-card h-full overflow-hidden rounded-sm p-2">
                  <div className="relative overflow-hidden rounded-sm h-[195px] sm:h-[195px]">
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.6 }}
                      src={treadmillAthleteImg}
                      alt="Member training on treadmill under hexagonal ceiling LEDs at KIAAN Fitness Studio"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kiaan-black/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-[10px] font-heading uppercase tracking-[0.18em] text-kiaan-gold">
                      {BRAND.tagline}
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-4">
            <SectionHeader
              eyebrow="About KIAAN Fitness Studio"
              title="MORE THAN A GYM."
              highlight="A LIFESTYLE."
              subtitle="KIAAN Fitness Studio is built around disciplined daily training—combining a clean, modern strength and conditioning floor with measurable body composition diagnostics."
            />

            <div className="mt-6 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.title} delay={0.08 * idx}>
                  <div className="kiaan-card flex items-start gap-4 rounded-sm p-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-kiaan-gold/15 border border-kiaan-gold/50 text-kiaan-gold">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base uppercase tracking-wider text-kiaan-ivory">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-kiaan-silver">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-6 flex flex-wrap items-center gap-4">
              <Button
                onClick={() =>
                  document.querySelector('#facilities')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Tour Our Facilities
                <ArrowRight className="h-4 w-4" />
              </Button>
              <span className="text-xs font-heading uppercase tracking-[0.18em] text-kiaan-silver">
                {BRAND.positioning}
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
