import { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { CUISINE_TABS, MEALS, MealItem } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface MealPreviewProps {
  onInspectMeal: (meal: MealItem) => void;
}

const GOAL_OPTIONS = ['All goals', 'Weight Loss', 'Muscle Gain', 'Performance', 'Healthy Lifestyle'];

export function MealPreview({ onInspectMeal }: MealPreviewProps) {
  const [selectedCuisine, setSelectedCuisine] = useState<string>('Mediterranean');
  const [selectedGoal, setSelectedGoal] = useState<string>('All goals');
  const [offset, setOffset] = useState(0);

  const filteredMeals = useMemo(() => {
    let list = MEALS;
    if (selectedCuisine !== 'All meals') {
      const cuisineMatch = list.filter((m) => m.cuisine === selectedCuisine);
      if (cuisineMatch.length > 0) list = cuisineMatch;
    }
    if (selectedGoal !== 'All goals') {
      const goalMatch = list.filter((m) => m.goal === selectedGoal);
      if (goalMatch.length > 0) list = goalMatch;
    }
    return list;
  }, [selectedCuisine, selectedGoal]);

  const displayedMeals = useMemo(() => {
    if (filteredMeals.length <= 4) return filteredMeals;
    return [0, 1, 2, 3].map((i) => filteredMeals[(offset + i) % filteredMeals.length]);
  }, [filteredMeals, offset]);

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + filteredMeals.length) % filteredMeals.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % filteredMeals.length);
  };

  return (
    <section id="meal-preview" className="bg-[#FAF7E8] py-16 sm:py-24">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10 gsap-reveal">
          <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.88] tracking-tight">
            MEAL PREVIEW
          </h2>
          <p className="font-script text-[#F26522] text-3xl sm:text-4xl md:text-5xl -mt-3 sm:-mt-4">
            Daily snapshot
          </p>
        </div>

        {/* Cuisine Tabs + Goal Select */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-14 gsap-reveal">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CUISINE_TABS.map((cuisine) => {
              const active = selectedCuisine === cuisine;
              return (
                <button
                  key={cuisine}
                  type="button"
                  onClick={() => {
                    setSelectedCuisine(cuisine);
                    setOffset(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#C8F135] text-[#0E4D36] border-[#0E4D36] font-bold shadow-sm'
                      : 'bg-white/75 text-[#12231B]/75 border-[#12231B]/15 hover:border-[#0E4D36]/40 hover:text-[#0E4D36]'
                  }`}
                >
                  {cuisine}
                </button>
              );
            })}
          </div>

          <div className="relative shrink-0">
            <select
              aria-label="Filter meals by goal"
              value={selectedGoal}
              onChange={(e) => {
                setSelectedGoal(e.target.value);
                setOffset(0);
              }}
              className="appearance-none bg-white border border-[#12231B]/20 rounded-full pl-4 pr-9 py-1.5 text-xs font-semibold text-[#0E4D36] focus:outline-none focus:ring-2 focus:ring-[#0E4D36] cursor-pointer"
            >
              {GOAL_OPTIONS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal === 'All goals' ? 'Filter by goal' : goal}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#0E4D36] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 4-Column Meal Container Cards */}
        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous meals"
            className="hidden md:flex w-10 h-10 rounded-full items-center justify-center text-[#0E4D36] hover:bg-[#0E4D36]/10 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {displayedMeals.map((meal) => (
              <article
                key={meal.id}
                onClick={() => onInspectMeal(meal)}
                className="gsap-stagger-card group relative mt-8 bg-[#0E4D36] text-[#FAF7E8] rounded-2xl p-4 pt-24 flex flex-col justify-between shadow-md hover:-translate-y-1 transition-all cursor-pointer"
              >
                {/* Overhanging Meal Container Photo */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[78%] h-[126px] rounded-2xl overflow-hidden bg-white p-1.5 shadow-lg border-2 border-[#C8F135]/70 group-hover:scale-[1.03] transition-transform">
                  <SmartImage
                    src={meal.image}
                    alt={meal.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {/* Tilted Orange Dietary Tag */}
                <span className="absolute top-14 right-3 rotate-12 bg-[#F26522] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow z-10">
                  {meal.badge}
                </span>

                <div>
                  <h3 className="font-display text-lg font-extrabold uppercase text-white leading-tight tracking-wide mb-3">
                    {meal.title}
                  </h3>

                  <div className="space-y-1 text-[11px] text-[#FAF7E8]/85 border-t border-white/15 pt-2.5">
                    <p>
                      <span className="font-semibold text-white">Dietary Tags:</span>{' '}
                      {meal.dietaryTags}
                    </p>
                    <p className="tabular-nums">
                      <span className="font-semibold text-white">Calories:</span> {meal.calories}
                    </p>
                    <p>
                      <span className="font-semibold text-white">Allergens:</span> {meal.allergens}
                    </p>
                    <p>
                      <span className="font-semibold text-white">Meal Type:</span> {meal.mealType}
                    </p>
                  </div>
                </div>

                {/* Macro Capsule Row */}
                <div className="grid grid-cols-3 gap-1.5 mt-4 pt-3 border-t border-white/15">
                  <div className="rounded-full border border-white/25 py-1 px-1.5 text-center text-[10px] tabular-nums">
                    Protein <strong className="text-[#C8F135]">{meal.protein}g</strong>
                  </div>
                  <div className="rounded-full border border-white/25 py-1 px-1.5 text-center text-[10px] tabular-nums">
                    Fat <strong className="text-[#C8F135]">{meal.fat}g</strong>
                  </div>
                  <div className="rounded-full border border-white/25 py-1 px-1.5 text-center text-[10px] tabular-nums">
                    Carbs <strong className="text-[#C8F135]">{meal.carbs}g</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next meals"
            className="hidden md:flex w-10 h-10 rounded-full items-center justify-center text-[#0E4D36] hover:bg-[#0E4D36]/10 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
