import { useState } from 'react';
import { Check } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';
import Button from '../common/Button';

export default function MembershipSection({ onSelectPlan }) {
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  const handleSelectCard = (plan) => {
    setSelectedPlanId(plan.id);
    onSelectPlan?.(`${plan.name} (${plan.duration})`);
  };

  const handleJoin = (e, plan) => {
    e.stopPropagation();
    handleSelectCard(plan);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="membership" className="relative py-14 lg:py-18 bg-kiaan-black">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          align="center"
          eyebrow="Membership Plans"
          title="INVEST IN YOUR"
          highlight="DISCIPLINE"
          subtitle="Choose a duration plan that fits your commitment horizon. Click any plan to select it and proceed to enquiry."
        />

        <div className="mt-8 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <Reveal key={plan.id} delay={idx * 0.05} className="flex">
                <article
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCard(plan)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectCard(plan);
                    }
                  }}
                  className={`relative flex w-full cursor-pointer flex-col rounded-sm p-5 transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#231d0c] via-kiaan-charcoal to-kiaan-charcoal border border-kiaan-gold shadow-gold-soft'
                      : 'kiaan-card hover:border-kiaan-gold/70'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-2.5 left-5 inline-flex items-center gap-1 rounded-sm bg-kiaan-gold px-2.5 py-0.5 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-kiaan-black">
                      <Check className="h-3 w-3" />
                      Selected
                    </div>
                  )}

                  <div className="flex items-baseline justify-between gap-2 pt-0.5">
                    <h3 className="font-heading text-lg uppercase tracking-wide text-kiaan-ivory">
                      {plan.name}
                    </h3>
                    <span className="text-[11px] font-heading uppercase tracking-[0.16em] text-kiaan-gold">
                      {plan.duration}
                    </span>
                  </div>

                  <div className="mt-3 border-y border-kiaan-gold-dark/35 py-2.5">
                    <p className="font-display text-2xl sm:text-[1.75rem] leading-none tracking-wide text-gold-metallic">
                      {plan.pricePlaceholder}
                    </p>
                    <p className="mt-1 text-[11px] text-kiaan-silver">
                      {plan.billingNote}
                    </p>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-kiaan-silver">
                    {plan.description}
                  </p>

                  <ul className="mt-3.5 space-y-2 flex-1">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-snug text-kiaan-ivory/90"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-kiaan-gold mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <Button
                      size="sm"
                      variant={isSelected ? 'primary' : 'outline'}
                      className="w-full"
                      onClick={(e) => handleJoin(e, plan)}
                    >
                      {isSelected ? 'Continue with Plan' : 'Join Now'}
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
