import {
  Dumbbell,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';

const ICON_MAP = {
  Dumbbell,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
  TrendingUp,
};

export default function WhyChooseSection() {
  return (
    <section className="relative py-16 lg:py-20 bg-kiaan-black">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          align="center"
          eyebrow="The KIAAN Standard"
          title="WHY TRAIN WITH"
          highlight="KIAAN?"
          subtitle="Built on commercial-grade machinery, structured training focus, and an environment engineered for real consistency."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_FEATURES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Dumbbell;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="kiaan-card h-full rounded-sm p-6 sm:p-7">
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
