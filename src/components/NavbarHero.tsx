import { useState } from 'react';
import { Menu, X, Star, Check } from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface NavbarHeroProps {
  onOpenQuiz: (promoCode?: string) => void;
  appliedPromo: string | null;
  onApplyPromo: (code: string) => void;
}

export function NavbarHero({ onOpenQuiz, appliedPromo, onApplyPromo }: NavbarHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="top" className="relative">
      {/* Full-bleed Hero Header */}
      <section className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex flex-col justify-between overflow-hidden bg-[#121D17] text-white">
        {/* Background Meal Photography */}
        <SmartImage
          src={ASSETS.heroMeal}
          alt="Fresh Fitness Food personalised ready-to-eat healthy meal prep bowls"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Measured contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-[#0A140F]/92"
        />

        {/* Top Bar */}
        <header className="relative z-20 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pt-4 sm:pt-6 flex items-center justify-between gap-4">
          {/* Desktop Left: Social Proof Cluster | Mobile Left: Brand Wordmark */}
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="lg:hidden flex flex-col leading-none font-display uppercase tracking-tight text-white"
            >
              <span className="text-base font-extrabold">FRESH</span>
              <span className="font-script text-sm text-[#C8F135] -my-1 lowercase font-bold">
                Fitness
              </span>
              <span className="text-base font-extrabold">FOOD</span>
            </a>

            <div className="hidden lg:flex items-center gap-3 bg-black/45 border border-white/15 rounded-full py-1.5 pl-2 pr-4">
              <div className="flex -space-x-2">
                {[ASSETS.avatar1, ASSETS.avatar2, ASSETS.avatar3].map((avatar, idx) => (
                  <SmartImage
                    key={idx}
                    src={avatar}
                    alt={`Fresh Fitness Food member ${idx + 1}`}
                    className="w-7 h-7 rounded-full object-cover border-2 border-[#C8F135]"
                  />
                ))}
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-bold tabular-nums text-white">12,340</p>
                <p className="text-[10px] text-white/80">
                  People already reaching their health goals
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Center: Stacked Brand Wordmark */}
          <a
            href="#top"
            className="hidden lg:flex flex-col items-center leading-none text-center whitespace-nowrap shrink-0 group"
          >
            <span className="font-display text-lg font-extrabold tracking-wider uppercase text-white">
              FRESH
            </span>
            <span className="font-script text-xl text-[#C8F135] -my-1.5 font-bold group-hover:scale-105 transition-transform">
              Fitness
            </span>
            <span className="font-display text-lg font-extrabold tracking-wider uppercase text-white">
              FOOD
            </span>
          </a>

          {/* Desktop Right: Tagline + Concise Nav + Menu */}
          <div className="flex items-center gap-5">
            <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-white/90">
              <a href="#stories" className="hover:text-[#C8F135] transition-colors whitespace-nowrap shrink-0">
                Stories
              </a>
              <a href="#how-it-works" className="hover:text-[#C8F135] transition-colors whitespace-nowrap shrink-0">
                How It Works
              </a>
              <a href="#plans" className="hover:text-[#C8F135] transition-colors whitespace-nowrap shrink-0">
                Plans
              </a>
              <a href="#meal-preview" className="hover:text-[#C8F135] transition-colors whitespace-nowrap shrink-0">
                Meals
              </a>
              <a href="#faqs" className="hover:text-[#C8F135] transition-colors whitespace-nowrap shrink-0">
                FAQs
              </a>
            </nav>

            <p className="hidden xl:block text-[11px] leading-snug text-white/85 max-w-[190px] text-right">
              We deliver premier, ready-to-eat meals tailored to your goals, lifestyle and body
            </p>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden relative z-30 mx-4 mt-2 rounded-2xl bg-[#0E4D36] border border-[#C8F135]/30 p-4 shadow-xl">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-[#FAF7E8]">
              <a href="#stories" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C8F135]">
                True Stories
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C8F135]">
                How It Works
              </a>
              <a href="#plans" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C8F135]">
                Choose Your Plan
              </a>
              <a href="#meal-preview" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C8F135]">
                Meal Preview
              </a>
              <a href="#faqs" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C8F135]">
                FAQs
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuiz();
                }}
                className="mt-1 w-full py-2.5 rounded-full bg-[#C8F135] text-[#0E4D36] font-bold text-sm cursor-pointer"
              >
                Create My Personal Plan
              </button>
            </nav>
          </div>
        )}

        {/* Hero Headline Area */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pb-8 sm:pb-10 pt-16 sm:pt-24">
          <div className="relative inline-block w-full">
            <p className="hero-stagger font-script text-4xl sm:text-5xl md:text-6xl text-[#DDF64B] leading-none mb-1 sm:mb-2 drop-shadow">
              Healthy Meals
            </p>

            <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="relative inline-block">
                <h1 className="hero-stagger font-display font-extrabold uppercase text-[clamp(3.6rem,11.5vw,9.8rem)] leading-[0.86] tracking-[-0.02em] text-[#FAF7E8] select-none">
                  <span className="hidden sm:inline">PERSONALISED</span>
                  <span className="sm:hidden block">
                    PERSON-
                    <br />
                    ALISED
                  </span>
                </h1>

                {/* Trustpilot Scalloped Circular Sticker */}
                <div className="hero-stagger absolute -top-8 right-2 sm:-top-10 sm:right-6 md:right-12 rotate-12 bg-[#FAF7E8] text-[#12231B] rounded-full w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center p-2 shadow-lg border-4 border-dashed border-[#F26522]">
                  <span className="text-[10px] font-bold tracking-tight text-[#0E4D36]">
                    Excellent
                  </span>
                  <div className="flex items-center gap-0.5 my-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="w-3 h-3 bg-[#00B67A] flex items-center justify-center rounded-[1px]"
                      >
                        <Star className="w-2 h-2 fill-white text-white" />
                      </span>
                    ))}
                  </div>
                  <span className="text-[9px] font-semibold text-[#12231B]/80">Trustpilot</span>
                </div>
              </div>

              {/* Mobile copy + CTA matching mobile mockup */}
              <div className="sm:hidden space-y-3 mt-1">
                <p className="text-xs text-white/90 max-w-[260px]">
                  We deliver premier, ready-to-eat meals tailored to your goals, lifestyle and body
                </p>
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    {[ASSETS.avatar1, ASSETS.avatar2, ASSETS.avatar3].map((avatar, idx) => (
                      <SmartImage
                        key={idx}
                        src={avatar}
                        alt={`Customer ${idx + 1}`}
                        className="w-7 h-7 rounded-full object-cover border-2 border-[#C8F135]"
                      />
                    ))}
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-bold tabular-nums">12,340</p>
                    <p className="text-[10px] text-white/80">People already reaching their health goals</p>
                  </div>
                </div>
              </div>

              {/* Desktop Primary Hero Action */}
              <div className="hero-stagger hidden sm:flex flex-col items-end gap-2 pb-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenQuiz(appliedPromo ?? undefined)}
                  className="px-7 py-3.5 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-sm sm:text-base shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
                >
                  Create My Personal Plan
                </button>
              </div>
            </div>

            <div className="sm:hidden mt-4">
              <button
                type="button"
                onClick={() => onOpenQuiz(appliedPromo ?? undefined)}
                className="w-full py-3.5 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-sm shadow-lg cursor-pointer"
              >
                Create My Personal Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Slim Promotional Banner (Lime Desktop / Orange Mobile) */}
      <button
        type="button"
        onClick={() => {
          onApplyPromo('SPRING45');
          onOpenQuiz('SPRING45');
        }}
        className="w-full py-2.5 px-4 text-center bg-[#F26522] sm:bg-[#C8F135] text-white sm:text-[#0E4D36] font-semibold text-xs sm:text-sm tracking-tight hover:brightness-95 transition-all cursor-pointer flex items-center justify-center gap-2"
      >
        <span>
          Get <strong>45% OFF</strong> your first week with code{' '}
          <strong className="underline decoration-dotted">SPRING45</strong>. Offer ends this week!
        </span>
        {appliedPromo === 'SPRING45' && (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold">
            <Check className="w-3.5 h-3.5" /> Applied
          </span>
        )}
      </button>
    </div>
  );
}
