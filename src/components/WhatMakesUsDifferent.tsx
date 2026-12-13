import { Award, Zap, UserCheck, ShieldCheck, Clock, Sliders } from 'lucide-react';
import { DIFFERENTIATORS } from '../data/siteData';
import { MealShowcase3D } from './MealShowcase3D';

function FeatureIcon({ name }: { name: string }) {
  switch (name) {
    case 'award':
      return <Award className="w-4 h-4" />;
    case 'zap':
      return <Zap className="w-4 h-4" />;
    case 'user':
      return <UserCheck className="w-4 h-4" />;
    case 'check':
      return <ShieldCheck className="w-4 h-4" />;
    case 'clock':
      return <Clock className="w-4 h-4" />;
    default:
      return <Sliders className="w-4 h-4" />;
  }
}

export function WhatMakesUsDifferent() {
  const leftItems = DIFFERENTIATORS.filter((d) => d.side === 'left');
  const rightItems = DIFFERENTIATORS.filter((d) => d.side === 'right');

  return (
    <section className="bg-[#FAF7E8] py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="mb-10 sm:mb-12 gsap-reveal">
          <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.88] tracking-tight">
            WHAT MAKES US
          </h2>
          <p className="font-script text-[#F26522] text-3xl sm:text-4xl md:text-5xl -mt-3 sm:-mt-4 ml-2">
            Different?
          </p>
        </div>

        {/* 3-Column Layout: Left Callouts — Interactive Three.js 3D Bento Bowl — Right Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 3 Feature Cards */}
          <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
            {leftItems.map((item) => (
              <div
                key={item.id}
                className="gsap-stagger-card bg-white/85 rounded-xl border border-[#12231B]/12 p-4 flex items-start gap-3.5 shadow-sm hover:border-[#0E4D36]/35 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-[#0E4D36] text-[#C8F135] flex items-center justify-center shrink-0 mt-0.5">
                  <FeatureIcon name={item.icon} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold uppercase text-[#0E4D36] tracking-wide leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#12231B]/75 leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Interactive Three.js 3D Container */}
          <div className="lg:col-span-4 order-1 lg:order-2">
            <MealShowcase3D />
          </div>

          {/* Right 3 Feature Cards */}
          <div className="lg:col-span-4 space-y-5 order-3">
            {rightItems.map((item) => (
              <div
                key={item.id}
                className="gsap-stagger-card bg-white/85 rounded-xl border border-[#12231B]/12 p-4 flex items-start gap-3.5 shadow-sm hover:border-[#0E4D36]/35 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-[#0E4D36] text-[#C8F135] flex items-center justify-center shrink-0 mt-0.5">
                  <FeatureIcon name={item.icon} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold uppercase text-[#0E4D36] tracking-wide leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#12231B]/75 leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
