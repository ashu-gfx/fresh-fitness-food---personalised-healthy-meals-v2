import { Check, X } from 'lucide-react';
import { ASSETS, PARTNER_LOGOS } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface PromoAndComparisonProps {
  onApplyPromoAndOpenQuiz: (code: string) => void;
  onOpenBusinessModal: () => void;
}

const FFF_BENEFITS = [
  'Based on goals & biometrics',
  'Measured to the gram',
  'Ready meals, daily delivery',
  'Pause or edit anytime',
  'Daily chilled doorstep drop',
  'Satisfaction guarantee',
];

const OTHER_BRANDS_CONS = [
  'Generic or fixed plans',
  'Rough macro estimates',
  'Cook or assemble yourself',
  'Rigid weekly plans',
  'Bulk weekly delivery',
  'No satisfaction guarantee',
];

export function PromoAndComparison({
  onApplyPromoAndOpenQuiz,
  onOpenBusinessModal,
}: PromoAndComparisonProps) {
  return (
    <>
      {/* Vibrant Orange Athlete Banner */}
      <section className="relative bg-[#F26522] text-white overflow-hidden">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="md:col-span-6 relative z-10 gsap-reveal">
            <span className="inline-block -rotate-6 border border-white/80 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-4 leading-tight">
              No risk · Limited time only · Cancel anytime
            </span>

            <h2 className="font-display font-extrabold uppercase text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[0.94] tracking-tight">
              TRY YOUR FIRST WEEK WITH{' '}
              <span className="font-script lowercase font-bold text-[#FAF7E8] text-[clamp(2.6rem,4.8vw,4.1rem)]">
                45% Off
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-white/95 mt-3 max-w-md leading-relaxed">
              Use Dina Asher-Smith&apos;s code <strong>DINA45</strong>. Ends this week. Pause or
              cancel anytime — no commitment.
            </p>

            <button
              type="button"
              onClick={() => onApplyPromoAndOpenQuiz('DINA45')}
              className="mt-6 px-7 py-3 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Try with 45% Off
            </button>
          </div>

          {/* Right Athlete Visual with Lime Brush Stroke */}
          <div className="md:col-span-6 relative flex items-center justify-center min-h-[260px] sm:min-h-[300px]">
            {/* Lime Paint Splash SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 260"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <path
                d="M45 140 Q 90 25, 210 55 T 370 90 Q 405 160, 320 215 T 95 210 Q 30 190, 45 140 Z"
                fill="#C8F135"
              />
            </svg>

            <div className="relative z-10 w-[260px] sm:w-[320px] h-[250px] sm:h-[280px] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FAF7E8]">
              <SmartImage
                src={ASSETS.athleteSprinter}
                alt="Sprinter athlete fuelled by Fresh Fitness Food"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* White DINA45 Coupon Tag */}
            <div className="relative z-20 -ml-8 sm:-ml-10 mt-28 rotate-[-8deg] bg-[#FAF7E8] text-[#F26522] font-display font-extrabold text-xl sm:text-2xl tracking-wide px-4 py-2 rounded-lg shadow-lg border-2 border-dashed border-[#F26522]">
              DINA45
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / Over Others? */}
      <section className="bg-[#FAF7E8] py-16 sm:py-24">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8">
          <div className="mb-10 gsap-reveal">
            <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.88] tracking-tight">
              WHY CHOOSE US
            </h2>
            <p className="font-script text-[#F26522] text-3xl sm:text-4xl md:text-5xl -mt-3 sm:-mt-4">
              Over Others?
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left/Center Main Comparison Block */}
            <div className="gsap-stagger-card lg:col-span-8 rounded-3xl border-4 border-[#C8F135] overflow-hidden bg-[#0E4D36] grid grid-cols-1 md:grid-cols-12 shadow-lg">
              <div className="md:col-span-7 min-h-[260px] md:min-h-[370px]">
                <SmartImage
                  src={ASSETS.whyChooseUsMeal}
                  alt="Macro balanced grilled chicken bowl with egg and fresh greens"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between text-[#FAF7E8]">
                <div>
                  <div className="mb-5 leading-none">
                    <span className="font-display text-2xl font-extrabold uppercase tracking-wide block">
                      FRESH
                    </span>
                    <span className="font-script text-xl text-[#C8F135] block -my-1">
                      Fitness
                    </span>
                    <span className="font-display text-2xl font-extrabold uppercase tracking-wide block">
                      FOOD
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {FFF_BENEFITS.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#C8F135] text-[#0E4D36] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyPromoAndOpenQuiz('SPRING45')}
                  className="mt-6 w-full py-2.5 px-4 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Create My Personal Plan
                </button>
              </div>
            </div>

            {/* Right Card: OTHER BRANDS */}
            <div className="gsap-stagger-card lg:col-span-4 rounded-3xl bg-[#F4EFE0] border border-[#12231B]/12 p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#0E4D36] mb-5">
                  OTHER BRANDS
                </h3>

                <ul className="space-y-2.5 text-xs sm:text-sm text-[#12231B]/75 relative z-10">
                  {OTHER_BRANDS_CONS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#0E4D36]/15 text-[#0E4D36] flex items-center justify-center shrink-0">
                        <X className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-end justify-end">
                <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-white shadow-md">
                  <SmartImage
                    src={ASSETS.shrugWoman}
                    alt="Person unsure about generic meal prep brands"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Section: Do You Run AN OFFICE, CAFÉ OR FITNESS STUDIO? */}
      <section className="bg-[#FAF7E8] pt-6 pb-16 sm:pb-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 gsap-reveal">
            <p className="font-script text-[#F26522] text-3xl sm:text-4xl leading-none mb-1">
              Do You Run
            </p>
            <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.94] tracking-tight">
              AN OFFICE, CAFÉ OR FITNESS STUDIO?
            </h2>
            <p className="text-sm text-[#12231B]/80 mt-3 mb-4">
              Fuel your team or clients with healthy meals
            </p>

            <ul className="space-y-1.5 text-xs sm:text-sm font-medium text-[#12231B]/85 mb-6 list-disc list-inside">
              <li>Office Lunches</li>
              <li>Meals for Studios &amp; Gyms</li>
              <li>Corporate Gift Cards</li>
              <li>Partner Programs with Perks</li>
            </ul>

            <button
              type="button"
              onClick={onOpenBusinessModal}
              className="px-7 py-3 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Discover Our Business Plans
            </button>
          </div>

          {/* Tilted Polaroid Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end gsap-reveal">
            <div className="relative bg-white p-3.5 pb-6 rounded-xl shadow-lg border border-[#12231B]/10 rotate-[2.5deg] max-w-[380px] w-full">
              <div className="rounded-lg overflow-hidden h-[220px] sm:h-[245px]">
                <SmartImage
                  src={ASSETS.b2bBaristas}
                  alt="Smiling cafe and studio team members"
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="absolute right-2 bottom-16 rotate-6 bg-[#F26522] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow">
                No Hassle, No Prep
              </span>

              <p className="font-script text-[#0E4D36] text-2xl sm:text-3xl text-center mt-4 leading-tight">
                Perfect choice for your business
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lime Corporate Partner Logo Strip */}
      <div className="bg-[#C8F135] text-[#0E4D36] py-4 px-4 overflow-x-auto no-scrollbar">
        <div className="max-w-[1220px] mx-auto flex items-center justify-between gap-8 min-w-max sm:min-w-0 font-display font-extrabold tracking-wide text-lg sm:text-xl">
          {PARTNER_LOGOS.map((partner) => (
            <span key={partner} className="whitespace-nowrap select-none">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
