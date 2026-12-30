import { ArrowUpRight, Globe, ShieldAlert, User } from 'lucide-react';
import { TRAINERS } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';

export default function TrainersSection() {
  return (
    <section
      id="trainers"
      className="relative py-16 lg:py-20 bg-kiaan-charcoal/35 border-t border-kiaan-gold-dark/25"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Coaching Team"
            title="MEET THE"
            highlight="COACHES"
            subtitle="Dedicated coaching slots designed for real trainer portraits, verified experience, and specialization details."
          />
          <div className="inline-flex items-center gap-2 rounded-sm border border-kiaan-gold-dark/50 bg-kiaan-black/80 px-3.5 py-2 text-xs text-kiaan-silver shrink-0">
            <ShieldAlert className="h-4 w-4 text-kiaan-gold shrink-0" />
            <span>Editable coach templates — ready for confirmed team photos & bios</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAINERS.map((trainer, idx) => (
            <Reveal key={trainer.id} delay={idx * 0.08}>
              <article className="kiaan-card overflow-hidden rounded-sm flex flex-col h-full">
                {/* Portrait Placeholder Frame */}
                <div className="relative h-64 bg-gradient-to-b from-kiaan-charcoal via-[#141414] to-kiaan-black flex flex-col items-center justify-center overflow-hidden border-b border-kiaan-gold-dark/35">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-kiaan-gold/50 bg-kiaan-black/80 text-kiaan-gold">
                    <User className="h-9 w-9" />
                  </div>
                  <p className="mt-4 text-[11px] font-heading uppercase tracking-[0.26em] text-kiaan-gold/80">
                    Trainer Photo Slot 0{idx + 1}
                  </p>
                  <p className="mt-1 text-xs text-kiaan-silver/70">
                    Upload portrait in studioData.js
                  </p>
                </div>

                <div className="p-6 flex flex-1 flex-col">
                  <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    {trainer.role}
                  </p>
                  <h3 className="mt-1 font-heading text-xl uppercase tracking-wide text-kiaan-ivory">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-xs text-kiaan-silver">{trainer.experience}</p>
                  <p className="mt-3 text-sm leading-relaxed text-kiaan-silver flex-1">
                    {trainer.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {trainer.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-sm border border-kiaan-gold-dark/40 bg-kiaan-black/70 px-2.5 py-1 text-[11px] text-kiaan-ivory/90"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-kiaan-gold-dark/25 pt-4">
                    <a
                      href={trainer.socials.instagram}
                      aria-label={`${trainer.name} Social Profile`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-kiaan-gold-dark/45 px-2.5 py-1.5 text-[11px] font-heading uppercase tracking-wider text-kiaan-silver hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Instagram
                    </a>
                    <a
                      href={trainer.socials.linkedin}
                      aria-label={`${trainer.name} LinkedIn`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-kiaan-gold-dark/45 px-2.5 py-1.5 text-[11px] font-heading uppercase tracking-wider text-kiaan-silver hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
