import { useState, FormEvent } from 'react';
import { X, Check, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { MealItem, PLAN_TIERS, PlanTier } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface PlanQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGoal?: string;
  initialTier?: PlanTier['id'];
  initialPromo?: string | null;
}

const GOALS = ['Weight Loss', 'Muscle Gain', 'Performance', 'Maintain & Energise'];
const EXCLUSIONS = ['None', 'Dairy-Free', 'Gluten-Free', 'Pescatarian', 'Vegetarian', 'Nut-Free'];

export function PlanQuizModal({
  isOpen,
  onClose,
  initialGoal = 'Weight Loss',
  initialTier = 'bespoke',
  initialPromo = null,
}: PlanQuizModalProps) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState(initialGoal);
  const [weightKg, setWeightKg] = useState(72);
  const [sessionsPerWeek, setSessionsPerWeek] = useState(4);
  const [tier, setTier] = useState<PlanTier['id']>(initialTier);
  const [exclusions, setExclusions] = useState<string[]>(['None']);
  const [promoCode, setPromoCode] = useState(initialPromo || 'SPRING45');
  const [email, setEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const selectedPlan = PLAN_TIERS.find((p) => p.id === tier) || PLAN_TIERS[1];
  const hasDiscount =
    promoCode.trim().toUpperCase() === 'SPRING45' ||
    promoCode.trim().toUpperCase() === 'DINA45';

  const baseWeekly = selectedPlan.pricePerDay * 5;
  const finalWeekly = hasDiscount ? +(baseWeekly * 0.55).toFixed(2) : baseWeekly;

  const baseKcal =
    goal === 'Muscle Gain'
      ? weightKg * 34 + sessionsPerWeek * 45
      : goal === 'Performance'
        ? weightKg * 31 + sessionsPerWeek * 55
        : goal === 'Weight Loss'
          ? weightKg * 23 + sessionsPerWeek * 25
          : weightKg * 28 + sessionsPerWeek * 35;

  const proteinG = Math.round(weightKg * (goal === 'Muscle Gain' ? 2.1 : 1.8));
  const fatG = Math.round((baseKcal * 0.27) / 9);
  const carbsG = Math.max(80, Math.round((baseKcal - proteinG * 4 - fatG * 9) / 4));

  const toggleExclusion = (item: string) => {
    if (item === 'None') {
      setExclusions(['None']);
      return;
    }
    const next = exclusions.filter((e) => e !== 'None');
    if (next.includes(item)) {
      const updated = next.filter((e) => e !== item);
      setExclusions(updated.length ? updated : ['None']);
    } else {
      setExclusions([...next, item]);
    }
  };

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setConfirmed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalised Meal Plan Quiz"
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
    >
      <div className="bg-[#FAF7E8] text-[#12231B] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#0E4D36]/20 relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quiz"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0E4D36]/10 text-[#0E4D36] flex items-center justify-center hover:bg-[#0E4D36] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {confirmed ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#C8F135] text-[#0E4D36] flex items-center justify-center mx-auto">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0E4D36]">
              YOUR PLAN IS READY!
            </h3>
            <p className="text-sm text-[#12231B]/80 max-w-md mx-auto">
              We&apos;ve saved your <strong>{selectedPlan.name}</strong> menu calibrated to{' '}
              <strong className="tabular-nums">{Math.round(baseKcal)} kcal/day</strong> and sent
              your first-week <strong>{hasDiscount ? '45% OFF ' : ''}</strong>schedule to{' '}
              <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmed(false);
                setStep(1);
                onClose();
              }}
              className="px-7 py-3 rounded-full bg-[#0E4D36] text-[#C8F135] font-bold text-sm cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522]">
                Step {step} of 4 · LAVO+ Nutrition Engine
              </span>
              <div className="w-full h-1.5 bg-[#0E4D36]/10 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#0E4D36] transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>

            {step === 1 && (
              <div>
                <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36] mb-2">
                  WHAT IS YOUR PRIMARY GOAL?
                </h3>
                <p className="text-xs sm:text-sm text-[#12231B]/75 mb-5">
                  We calibrate your daily calories, protein ratio, and meal cadence around your
                  target.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GOALS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGoal(g)}
                      className={`p-4 rounded-2xl border text-left font-semibold text-sm transition-all cursor-pointer ${
                        goal === g
                          ? 'bg-[#0E4D36] text-[#C8F135] border-[#0E4D36]'
                          : 'bg-white text-[#12231B] border-[#12231B]/15 hover:border-[#0E4D36]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36]">
                  BIOMETRICS &amp; TRAINING
                </h3>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>Current Weight</span>
                    <span className="tabular-nums text-[#0E4D36]">{weightKg} kg</span>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={125}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-[#0E4D36] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>Weekly Workouts</span>
                    <span className="tabular-nums text-[#0E4D36]">{sessionsPerWeek} sessions/wk</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={7}
                    value={sessionsPerWeek}
                    onChange={(e) => setSessionsPerWeek(Number(e.target.value))}
                    className="w-full accent-[#0E4D36] cursor-pointer"
                  />
                </div>

                <div className="rounded-2xl bg-[#0E4D36] text-[#FAF7E8] p-4 grid grid-cols-4 gap-2 text-center">
                  <div>
                    <p className="text-[10px] text-white/70">Daily Target</p>
                    <p className="font-display text-xl font-bold text-[#C8F135] tabular-nums">
                      {Math.round(baseKcal)} kcal
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/70">Protein</p>
                    <p className="font-display text-xl font-bold tabular-nums">{proteinG}g</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/70">Carbs</p>
                    <p className="font-display text-xl font-bold tabular-nums">{carbsG}g</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/70">Fat</p>
                    <p className="font-display text-xl font-bold tabular-nums">{fatG}g</p>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36]">
                  CHOOSE TIER &amp; EXCLUSIONS
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {PLAN_TIERS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setTier(p.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        tier === p.id
                          ? 'bg-[#0E4D36] text-white border-[#0E4D36]'
                          : 'bg-white text-[#12231B] border-[#12231B]/15'
                      }`}
                    >
                      <p className="font-display font-extrabold text-lg">{p.name}</p>
                      <p className="text-[11px] opacity-80 tabular-nums">£{p.pricePerDay}/day</p>
                    </button>
                  ))}
                </div>

                <div>
                  <p className="text-xs font-bold text-[#0E4D36] mb-2">Dietary Exclusions</p>
                  <div className="flex flex-wrap gap-2">
                    {EXCLUSIONS.map((item) => {
                      const active = exclusions.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleExclusion(item)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                            active
                              ? 'bg-[#C8F135] text-[#0E4D36] border-[#0E4D36]'
                              : 'bg-white text-[#12231B]/75 border-[#12231B]/15'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <form onSubmit={handleConfirm} className="space-y-4">
                <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36]">
                  YOUR PERSONALISED SUMMARY
                </h3>

                <div className="rounded-2xl bg-white border border-[#12231B]/15 p-4 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#12231B]/70">Selected Plan</span>
                    <strong className="text-[#0E4D36]">
                      {selectedPlan.name} ({goal})
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#12231B]/70">Daily Target</span>
                    <strong className="tabular-nums">
                      {Math.round(baseKcal)} kcal · {proteinG}g Protein
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#12231B]/70">Exclusions</span>
                    <strong>{exclusions.join(', ')}</strong>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-dashed border-[#12231B]/15">
                    <span className="text-[#12231B]/70">5-Day First Week</span>
                    <div className="text-right tabular-nums">
                      {hasDiscount && (
                        <span className="line-through text-[#12231B]/45 mr-2">
                          £{baseWeekly.toFixed(2)}
                        </span>
                      )}
                      <strong className="text-[#0E4D36] text-base">£{finalWeekly.toFixed(2)}</strong>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0E4D36] mb-1">
                    Promo Code (SPRING45 or DINA45)
                  </label>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#12231B]/20 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0E4D36]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0E4D36] mb-1">
                    Email for Your Custom Menu
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white border border-[#12231B]/20 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0E4D36]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-sm shadow cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Lock In My Personalised Plan
                </button>
              </form>
            )}

            <div className="flex items-center justify-between mt-7 pt-4 border-t border-[#12231B]/10">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E4D36] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              ) : (
                <span />
              )}

              {step < 4 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#0E4D36] text-[#C8F135] font-bold text-xs sm:text-sm hover:bg-[#093826] transition-colors cursor-pointer"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function MealDetailModal({
  meal,
  onClose,
  onStartWithMeal,
}: {
  meal: MealItem | null;
  onClose: () => void;
  onStartWithMeal: (goal: string) => void;
}) {
  if (!meal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={meal.title}
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
    >
      <div className="bg-[#FAF7E8] text-[#12231B] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#0E4D36]/20 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close meal preview"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white text-[#0E4D36] flex items-center justify-center shadow hover:bg-[#C8F135] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-56 w-full">
          <SmartImage src={meal.image} alt={meal.title} className="w-full h-full object-cover" />
        </div>

        <div className="p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#F26522]">
            {meal.cuisine} · {meal.mealType}
          </span>
          <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36] mt-1">
            {meal.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#12231B]/80 mt-2 leading-relaxed">
            {meal.description}
          </p>

          <div className="grid grid-cols-3 gap-2 my-5">
            <div className="rounded-xl bg-[#0E4D36] text-white p-3 text-center">
              <p className="text-[10px] opacity-75">Protein</p>
              <p className="font-display text-2xl font-bold text-[#C8F135] tabular-nums">
                {meal.protein}g
              </p>
            </div>
            <div className="rounded-xl bg-[#0E4D36] text-white p-3 text-center">
              <p className="text-[10px] opacity-75">Fat</p>
              <p className="font-display text-2xl font-bold text-[#C8F135] tabular-nums">
                {meal.fat}g
              </p>
            </div>
            <div className="rounded-xl bg-[#0E4D36] text-white p-3 text-center">
              <p className="text-[10px] opacity-75">Carbs</p>
              <p className="font-display text-2xl font-bold text-[#C8F135] tabular-nums">
                {meal.carbs}g
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartWithMeal(meal.goal)}
            className="w-full py-3 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-sm cursor-pointer"
          >
            Add Similar Meals to My Plan
          </button>
        </div>
      </div>
    </div>
  );
}

export function BusinessInquiryModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [company, setCompany] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [teamSize, setTeamSize] = useState('15–50 people');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !workEmail.includes('@')) return;
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Corporate and Studio Meal Plans"
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
    >
      <div className="bg-[#FAF7E8] text-[#12231B] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#0E4D36]/20 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close business inquiry"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0E4D36]/10 text-[#0E4D36] flex items-center justify-center hover:bg-[#0E4D36] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {sent ? (
          <div className="text-center py-4 space-y-3">
            <Check className="w-10 h-10 text-[#0E4D36] bg-[#C8F135] rounded-full p-2 mx-auto" />
            <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36]">
              REQUEST RECEIVED
            </h3>
            <p className="text-xs sm:text-sm text-[#12231B]/80">
              Our partnerships team will reach out to <strong>{workEmail}</strong> within 1
              business day with bespoke corporate tasting options for <strong>{company}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-[#0E4D36] text-[#C8F135] font-bold text-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="font-script text-[#F26522] text-2xl leading-none">
                Fresh Fitness Food for Teams
              </p>
              <h3 className="font-display text-3xl font-extrabold uppercase text-[#0E4D36] mt-1">
                BUSINESS &amp; STUDIO PLANS
              </h3>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0E4D36] mb-1">
                Office, Café or Studio Name
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Shoreditch Athletic Club"
                className="w-full rounded-xl bg-white border border-[#12231B]/20 px-3.5 py-2 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0E4D36] mb-1">Work Email</label>
              <input
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="team@company.com"
                className="w-full rounded-xl bg-white border border-[#12231B]/20 px-3.5 py-2 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0E4D36] mb-1">Team Size</label>
              <select
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#12231B]/20 px-3.5 py-2 text-xs sm:text-sm"
              >
                <option>10–15 people</option>
                <option>15–50 people</option>
                <option>50–200 people</option>
                <option>200+ enterprise</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-sm cursor-pointer"
            >
              Request Tasting Box &amp; Pricing
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
