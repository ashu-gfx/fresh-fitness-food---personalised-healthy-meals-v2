import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRESS_LOGOS, STORY_CATEGORIES, TESTIMONIALS } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface TrueStoriesProps {
  onSelectGoal: (goal: string) => void;
}

export function TrueStories({ onSelectGoal }: TrueStoriesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Weight Loss');
  const [carouselOffset, setCarouselOffset] = useState(0);

  const filtered = useMemo(() => {
    if (activeCategory === 'All reviews') return TESTIMONIALS;
    const exact = TESTIMONIALS.filter((t) => t.category === activeCategory);
    return exact.length > 0 ? exact : TESTIMONIALS;
  }, [activeCategory]);

  const visibleStories = useMemo(() => {
    if (filtered.length <= 3) return filtered;
    return [0, 1, 2].map((i) => filtered[(carouselOffset + i) % filtered.length]);
  }, [filtered, carouselOffset]);

  const handlePrev = () => {
    setCarouselOffset((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    setCarouselOffset((prev) => (prev + 1) % filtered.length);
  };

  return (
    <section id="stories" className="bg-[#FAF7E8] pt-14 sm:pt-20">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        {/* Section Title */}
        <div className="text-center mb-8 sm:mb-10 gsap-reveal">
          <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.88] tracking-tight">
            TRUE STORIES
          </h2>
          <p className="font-script text-[#F26522] text-3xl sm:text-4xl md:text-5xl -mt-3 sm:-mt-4">
            Measurable Results
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 gsap-reveal">
          {STORY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setCarouselOffset(0);
                }}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#C8F135] text-[#0E4D36] border-[#0E4D36] font-semibold shadow-sm'
                    : 'bg-white/70 text-[#12231B]/75 border-[#12231B]/15 hover:border-[#0E4D36]/40 hover:text-[#0E4D36]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Card Story Grid with Carousel Controls */}
        <div className="relative flex items-center gap-3 pb-14 sm:pb-20">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client stories"
            className="hidden md:flex w-10 h-10 rounded-full items-center justify-center text-[#0E4D36] hover:bg-[#0E4D36]/10 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {visibleStories.map((story) => (
              <article
                key={story.id}
                className="gsap-stagger-card relative bg-[#FBF9EE] rounded-2xl border border-[#12231B]/15 p-5 pt-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Floating Result Stickers */}
                <div className="absolute -top-3.5 right-4 flex items-center gap-1.5">
                  <span className="inline-block -rotate-6 bg-[#0E4D36] text-[#FAF7E8] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow tabular-nums">
                    {story.metricBadge}
                  </span>
                  <span className="inline-block rotate-3 bg-white text-[#0E4D36] border border-[#0E4D36]/30 text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow tabular-nums">
                    {story.durationBadge}
                  </span>
                </div>

                <div>
                  {/* Before / After Photo Pair + Identity */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-1 shrink-0">
                      <SmartImage
                        src={story.beforeImg}
                        alt={`${story.name} before`}
                        className="w-11 h-14 rounded-lg object-cover border border-[#12231B]/15"
                      />
                      <SmartImage
                        src={story.afterImg}
                        alt={`${story.name} after`}
                        className="w-11 h-14 rounded-lg object-cover border border-[#C8F135]"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-extrabold uppercase text-[#0E4D36] leading-none">
                        {story.name}
                      </h3>
                      <p className="text-xs text-[#12231B]/70 mt-1">{story.ageRole}</p>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#12231B]/85 mb-5">
                    {story.quote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectGoal(story.category)}
                  className="w-full py-2.5 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] text-xs font-bold transition-colors cursor-pointer"
                >
                  Get Similar Results
                </button>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client stories"
            className="hidden md:flex w-10 h-10 rounded-full items-center justify-center text-[#0E4D36] hover:bg-[#0E4D36]/10 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Deep Green Press Logo Strip */}
      <div className="bg-[#0E4D36] text-[#FAF7E8] py-4 px-4 overflow-x-auto no-scrollbar">
        <div className="max-w-[1260px] mx-auto flex items-center justify-between gap-8 min-w-max sm:min-w-0">
          {PRESS_LOGOS.map((logo) => (
            <span
              key={logo.name}
              className={`${logo.style} opacity-90 hover:opacity-100 transition-opacity select-none whitespace-nowrap`}
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
