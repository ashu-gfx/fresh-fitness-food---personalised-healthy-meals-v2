import { Check, X } from 'lucide-react';
import { PLAN_TIERS, PlanTier } from '../data/siteData';

interface PlanComparisonProps {
  onSelectPlan: (tier: PlanTier['id']) => void;
}

export function PlanComparison({ onSelectPlan }: PlanComparisonProps) {
  return (
    <section
      id="plans"
      className="relative bg-[#0E4D36] text-[#FAF7E8] py-16 sm:py-24 overflow-hidden"
    >
      {/* Subtle Organic Topographic Background Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.07] pointer-events-none"
      >
        <path
          d="M-80 120 C 260 20, 480 280, 820 140 C 1020 60, 1140 160, 1300 100"
          fill="none"
          stroke="#C8F135"
          strokeWidth="3"
        />
        <path
          d="M-80 340 C 220 220, 520 460, 880 320 C 1080 240, 1180 360, 1300 300"
          fill="none"
          stroke="#C8F135"
          strokeWidth="3"
        />
        <path
          d="M-80 510 C 300 410, 620 580, 960 460 C 1140 390, 1220 480, 1320 440"
          fill="none"
          stroke="#FAF7E8"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-8">
        {/* Heading + Floating Stickers */}
        <div className="relative text-center mb-12 sm:mb-16 gsap-reveal">
          <p className="font-script text-[#C8F135] text-3xl sm:text-4xl md:text-5xl leading-none">
            Choose the Plan
          </p>
          <h2 className="font-display font-extrabold uppercase text-white text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.9] tracking-tight mt-1">
            THAT FITS YOU
          </h2>

          {/* Small Decorative Guarantee Notes */}
          <div className="hidden md:flex flex-col gap-1.5 items-end absolute -top-2 right-4">
            <span className="rotate-[-5deg] bg-[#FAF7E8] text-[#0E4D36] text-[10px] font-bold px-3 py-1 rounded-full border border-[#F26522] shadow">
              No locked contracts · Pause anytime
            </span>
            <span className="rotate-[4deg] bg-[#C8F135] text-[#0E4D36] text-[10px] font-bold px-3 py-1 rounded-sm shadow">
              Freshly prepared daily
            </span>
          </div>
        </div>

        {/* 3 Ticket-Notched Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PLAN_TIERS.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <div
                key={plan.id}
                className={`gsap-stagger-card ticket-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  isFeatured
                    ? 'bg-[#FAF7E8] text-[#12231B] shadow-xl md:-my-2'
                    : 'bg-[#093826]/85 text-[#FAF7E8] border border-white/15'
                }`}
              >
                <span className="ticket-notch-left" aria-hidden="true" />
                <span className="ticket-notch-right" aria-hidden="true" />

                <div>
                  <div className="text-center mb-6">
                    <h3
                      className={`font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight ${
                        isFeatured ? 'text-[#0E4D36]' : 'text-white'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        isFeatured ? 'text-[#12231B]/70' : 'text-[#FAF7E8]/75'
                      }`}
                    >
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3 mb-7">
                    {plan.features.map((feat) => (
                      <li key={feat.label} className="flex items-center gap-3 text-xs sm:text-sm">
                        {feat.included ? (
                          <span className="w-5 h-5 rounded-full bg-[#C8F135] text-[#0E4D36] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        ) : (
                          <span className="w-5 h-5 rounded-full bg-white/10 text-white/45 flex items-center justify-center shrink-0">
                            <X className="w-3 h-3 stroke-[2.5]" />
                          </span>
                        )}
                        <span
                          className={
                            feat.included
                              ? isFeatured
                                ? 'text-[#12231B] font-medium'
                                : 'text-[#FAF7E8]'
                              : 'text-white/45 line-through'
                          }
                        >
                          {feat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dashed Ticket Perforation + Price CTA */}
                <div
                  className={`pt-5 border-t border-dashed ${
                    isFeatured ? 'border-[#0E4D36]/25' : 'border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className="w-full py-2.5 px-5 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    {plan.ctaLabel}
                  </button>
                  <p
                    className={`text-center font-display font-bold tracking-wide text-xs sm:text-sm mt-3 tabular-nums ${
                      isFeatured ? 'text-[#0E4D36]' : 'text-[#FAF7E8]/90'
                    }`}
                  >
                    FROM £{plan.pricePerDay}/DAY*
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
