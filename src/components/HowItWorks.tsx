import { Paperclip } from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface HowItWorksProps {
  onOpenQuiz: () => void;
}

export function HowItWorks({ onOpenQuiz }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="bg-[#FAF7E8] py-16 sm:py-24">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-8">
        {/* Title */}
        <div className="text-center mb-10 sm:mb-14 gsap-reveal">
          <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.88] tracking-tight">
            HOW IT WORKS?
          </h2>
          <p className="font-script text-[#F26522] text-3xl sm:text-4xl md:text-5xl -mt-3 sm:-mt-4">
            Three Simple Steps
          </p>
        </div>

        {/* Asymmetric 3-Column Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Step 1 + Noodle Thumbnail */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="gsap-stagger-card folded-card rounded-2xl bg-[#0E4D36] text-[#FAF7E8] p-6 sm:p-7 flex flex-col justify-between min-h-[210px]">
              <div>
                <h3 className="font-script text-3xl sm:text-4xl text-white mb-2">
                  1. take the quiz
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF7E8]/85 leading-relaxed">
                  5 quick questions about your goals, lifestyle and biometrics — takes less than 5
                  minutes.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="mt-5 w-full py-2.5 px-4 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Create My Personal Plan
              </button>
            </div>

            <div className="gsap-stagger-card relative rounded-2xl overflow-hidden h-[175px] border border-[#12231B]/10 shadow-sm">
              <SmartImage
                src={ASSETS.howItWorksNoodle}
                alt="Freshly cooked soba noodle vegetable prep box"
                className="w-full h-full object-cover"
              />
              {/* Scalloped Sticker */}
              <div className="absolute right-4 bottom-3 -rotate-6 bg-[#FAF7E8] text-[#0E4D36] px-3 py-2 rounded-full border-2 border-dashed border-[#C8F135] shadow-md text-[10px] font-bold leading-tight text-center">
                Takes 5 min
                <br />
                No signup needed
                <br />
                Cancel anytime
              </div>
            </div>
          </div>

          {/* Middle Column: Step 2 + Step 3 */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="gsap-stagger-card folded-card rounded-2xl bg-[#0E4D36] text-[#FAF7E8] p-6 sm:p-7 flex-1 flex flex-col justify-center min-h-[185px]">
              <h3 className="font-script text-3xl sm:text-4xl text-white mb-2">
                2. get your plan
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF7E8]/85 leading-relaxed">
                Our LAVO+ system and expert nutritionist create your meals with macro-level
                precision.
              </p>
            </div>

            <div className="gsap-stagger-card relative flex-1">
              {/* Cute Orange Paperclip */}
              <div
                aria-hidden="true"
                className="absolute -top-3 right-5 z-20 text-[#F26522] rotate-12 drop-shadow-sm"
              >
                <Paperclip className="w-8 h-8 stroke-[2.5]" />
              </div>
              <div className="folded-card rounded-2xl bg-[#0E4D36] text-[#FAF7E8] p-6 sm:p-7 h-full flex flex-col justify-center min-h-[195px]">
                <h3 className="font-script text-3xl sm:text-4xl text-white mb-2">
                  3. eat &amp; enjoy
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF7E8]/85 leading-relaxed">
                  Get your macro-balanced plan within 24h or on your chosen days. Pause or change
                  anytime.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Large Meal Prep Containers Photo */}
          <div className="lg:col-span-4">
            <div className="gsap-stagger-card relative rounded-2xl overflow-hidden h-full min-h-[290px] lg:min-h-[405px] border border-[#12231B]/10 shadow-sm">
              <SmartImage
                src={ASSETS.howItWorksRight}
                alt="Freshly portioned chicken, broccoli and egg meal prep containers"
                className="w-full h-full object-cover"
              />
              <div className="absolute right-4 bottom-4 rotate-[-6deg] bg-[#C8F135] text-[#0E4D36] px-3.5 py-2 rounded-lg shadow-md text-xs font-extrabold leading-tight text-center">
                Delivery
                <br />
                within 24h
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
