import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NavbarHero } from './components/NavbarHero';
import { TrueStories } from './components/TrueStories';
import { HowItWorks } from './components/HowItWorks';
import { PlanComparison } from './components/PlanComparison';
import { WhatMakesUsDifferent } from './components/WhatMakesUsDifferent';
import { MealPreview } from './components/MealPreview';
import { PromoAndComparison } from './components/PromoAndComparison';
import { CommunityAndFooter } from './components/CommunityAndFooter';
import {
  BusinessInquiryModal,
  MealDetailModal,
  PlanQuizModal,
} from './components/PlanQuizModal';
import { MealItem, PlanTier } from './data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizGoal, setQuizGoal] = useState('Weight Loss');
  const [quizTier, setQuizTier] = useState<PlanTier['id']>('bespoke');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [inspectedMeal, setInspectedMeal] = useState<MealItem | null>(null);
  const [businessModalOpen, setBusinessModalOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger-card').forEach((card, i) => {
        gsap.from(card, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          delay: (i % 4) * 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const openQuiz = (opts?: { goal?: string; tier?: PlanTier['id']; promo?: string }) => {
    if (opts?.goal) setQuizGoal(opts.goal);
    if (opts?.tier) setQuizTier(opts.tier);
    if (opts?.promo) setAppliedPromo(opts.promo);
    setQuizOpen(true);
  };

  const scrollToPlans = () => {
    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-[#FAF7E8] text-[#12231B]">
      <NavbarHero
        appliedPromo={appliedPromo}
        onApplyPromo={(code) => setAppliedPromo(code)}
        onOpenQuiz={(promo) => openQuiz({ promo })}
      />

      <main>
        <TrueStories
          onSelectGoal={(goal) =>
            openQuiz({
              goal:
                goal === 'All reviews' || goal === 'Special Diets' || goal === 'Healthy Lifestyle'
                  ? 'Weight Loss'
                  : goal,
            })
          }
        />

        <HowItWorks onOpenQuiz={() => openQuiz()} />

        <PlanComparison onSelectPlan={(tier) => openQuiz({ tier })} />

        <WhatMakesUsDifferent />

        <MealPreview onInspectMeal={(meal) => setInspectedMeal(meal)} />

        <PromoAndComparison
          onApplyPromoAndOpenQuiz={(code) => {
            setAppliedPromo(code);
            openQuiz({ promo: code });
          }}
          onOpenBusinessModal={() => setBusinessModalOpen(true)}
        />

        <CommunityAndFooter
          onOpenQuiz={(promo) => openQuiz({ promo })}
          onScrollToPlans={scrollToPlans}
        />
      </main>

      <PlanQuizModal
        key={`${quizOpen}-${quizGoal}-${quizTier}-${appliedPromo}`}
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        initialGoal={quizGoal}
        initialTier={quizTier}
        initialPromo={appliedPromo}
      />

      <MealDetailModal
        meal={inspectedMeal}
        onClose={() => setInspectedMeal(null)}
        onStartWithMeal={(goal) => {
          setInspectedMeal(null);
          openQuiz({ goal: goal === 'Healthy Lifestyle' ? 'Maintain & Energise' : goal });
        }}
      />

      <BusinessInquiryModal
        isOpen={businessModalOpen}
        onClose={() => setBusinessModalOpen(false)}
      />
    </div>
  );
}
