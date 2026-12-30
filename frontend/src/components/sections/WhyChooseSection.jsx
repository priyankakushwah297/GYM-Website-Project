import { useEffect, useState } from 'react';
import {
  Dumbbell,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../../data/studioData';
import { SectionHeader } from '../common/SectionHeader';

const ICON_MAP = {
  Dumbbell,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
  TrendingUp,
};

export default function WhyChooseSection() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    try {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mq.matches);
      const onChange = (e) => setReducedMotion(e.matches);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    } catch {
      return undefined;
    }
  }, []);

  return (
    <section className="relative py-16 lg:py-20 bg-kiaan-black overflow-hidden">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          align="center"
          eyebrow="The KIAAN Standard"
          title="WHY TRAIN WITH"
          highlight="KIAAN?"
          subtitle="Built on commercial-grade machinery, structured training focus, and an environment engineered for real consistency."
        />

        {reducedMotion ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_FEATURES.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Dumbbell;
              return (
                <div key={item.id} className="kiaan-card h-full rounded-sm p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-kiaan-gold/50 bg-kiaan-gold/10 text-kiaan-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl text-kiaan-gold/30">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg uppercase tracking-wider text-kiaan-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-kiaan-silver">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative mt-10 pt-6 pb-4">
            {/* Subtle Arched Spotlight Dome Behind Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 sm:inset-x-12 top-0 bottom-0 rounded-t-[100%] bg-gradient-to-b from-kiaan-gold/[0.08] via-kiaan-gold/[0.03] to-transparent blur-[1px]"
            />

            {/* Soft Left/Right Edge Fade Mask Viewport */}
            <div
              className="relative overflow-hidden py-2"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
              }}
            >
              <div className="kiaan-why-track">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex gap-5 lg:gap-6 pr-5 lg:pr-6 shrink-0"
                  >
                    {WHY_CHOOSE_FEATURES.map((item, idx) => {
                      const Icon = ICON_MAP[item.icon] || Dumbbell;
                      return (
                        <div
                          key={`${dup}-${item.id}`}
                          className="kiaan-card shrink-0 w-[82vw] max-w-[320px] sm:w-[320px] sm:max-w-none lg:w-[360px] xl:w-[390px] rounded-sm p-6 sm:p-7 shadow-card-dark"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-kiaan-gold/50 bg-kiaan-gold/10 text-kiaan-gold">
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className="font-display text-2xl text-kiaan-gold/30">
                              0{idx + 1}
                            </span>
                          </div>
                          <h3 className="mt-5 font-heading text-lg uppercase tracking-wider text-kiaan-ivory">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-kiaan-silver">
                            {item.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
