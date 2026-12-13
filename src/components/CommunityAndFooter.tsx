import { useState, FormEvent } from 'react';
import { Plus, X, Heart, MessageCircle, CheckCircle2 } from 'lucide-react';
import { ASSETS, FAQS, INSTAGRAM_POSTS } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface CommunityAndFooterProps {
  onOpenQuiz: (promoCode?: string) => void;
  onScrollToPlans: () => void;
}

export function CommunityAndFooter({ onOpenQuiz, onScrollToPlans }: CommunityAndFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [supportMessageSent, setSupportMessageSent] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
  };

  return (
    <div className="bg-[#FAF7E8]">
      {/* FAQs + Instagram Grid */}
      <section id="faqs" className="py-16 sm:py-24 max-w-[1220px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: FAQs */}
          <div className="lg:col-span-6 gsap-reveal">
            <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5vw,4rem)] leading-[0.88] tracking-tight">
              FAQs
            </h2>
            <p className="font-script text-[#F26522] text-3xl sm:text-4xl -mt-2 mb-6">
              We&apos;ve Got Answers!
            </p>

            <div className="space-y-2.5">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-xl border transition-colors overflow-hidden ${
                      isOpen
                        ? 'bg-[#0E4D36] text-[#FAF7E8] border-[#0E4D36]'
                        : 'bg-[#F2EDD4] text-[#0E4D36] border-[#12231B]/12'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <span className="font-display font-bold uppercase text-base sm:text-lg tracking-wide">
                        {faq.question}
                      </span>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          isOpen ? 'bg-white text-[#0E4D36]' : 'text-[#0E4D36]'
                        }`}
                      >
                        {isOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm leading-relaxed text-[#FAF7E8]/90">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Orange Support Bar */}
            <div className="mt-4 rounded-xl bg-[#F26522] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span>
                Still have questions? Message us or email{' '}
                <strong>hello@freshfitnessfood.com</strong>
              </span>
              <button
                type="button"
                onClick={() => setSupportMessageSent(true)}
                className="inline-flex items-center gap-1.5 bg-white text-[#F26522] font-bold px-3 py-1.5 rounded-full hover:bg-[#FAF7E8] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                {supportMessageSent ? 'Nutritionist Notified!' : 'Ask a Nutritionist'}
              </button>
            </div>
          </div>

          {/* Right: Follow Us On Instagram */}
          <div className="lg:col-span-6 gsap-reveal">
            <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.75rem,5vw,4rem)] leading-[0.88] tracking-tight">
              FOLLOW
            </h2>
            <p className="font-script text-[#F26522] text-3xl sm:text-4xl -mt-2 mb-2">
              Us On Instagram
            </p>
            <p className="text-xs sm:text-sm text-[#12231B]/75 mb-6 max-w-md">
              Even more real stories, transformations, exclusive offers — and your chance to win
              giveaways!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {INSTAGRAM_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-xl p-2.5 border border-[#12231B]/10 shadow-sm hover:-translate-y-1 transition-transform"
                >
                  <div className="h-44 sm:h-40 rounded-lg overflow-hidden mb-2.5">
                    <SmartImage
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#0E4D36] px-1">
                    <span className="truncate">@{post.handle}</span>
                    <Heart className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                  </div>
                  <p className="text-[11px] text-[#12231B]/70 mt-1 px-1 line-clamp-2">
                    {post.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* READY TO GET THE RESULTS You Want? Dark Banner */}
      <section className="relative bg-[#131C17] text-white overflow-hidden">
        <SmartImage
          src={ASSETS.readyBannerBg}
          alt="Chef-prepared healthy meals ready for doorstep delivery"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E1913]/95 via-[#0E1913]/80 to-[#0E1913]/65"
        />

        <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl gsap-reveal">
            <span className="inline-block rotate-[-4deg] bg-[#F26522] text-white text-[10px] font-bold px-3 py-1 rounded-full mb-3">
              No risk · Limited time only · Cancel anytime
            </span>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2.5rem,5vw,4rem)] leading-[0.9] tracking-tight">
              READY TO GET THE RESULTS{' '}
              <span className="font-script lowercase font-bold text-[#C8F135] block sm:inline">
                You Want?
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-white/85 mt-3 max-w-md leading-relaxed">
              Take our 5-minute test — and start enjoying your personalised meal plan this week,
              effortlessly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-[270px] shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuiz('DINA45')}
              className="w-full py-3 px-6 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm shadow-lg cursor-pointer"
            >
              Create My Personal Plan
            </button>
            <button
              type="button"
              onClick={onScrollToPlans}
              className="w-full py-3 px-6 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Browse all plans
            </button>
          </div>
        </div>

        <div className="relative z-10 bg-[#C8F135] text-[#0E4D36] text-center py-2 px-4 text-xs font-semibold">
          Use Dina Asher-Smith&apos;s code <strong>DINA45</strong> on your first week. Offer ends
          this week only!
        </div>
      </section>

      {/* Subscribe & Founder Quote Section */}
      <section className="py-16 sm:py-24 max-w-[1180px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: SUBSCRIBE & Get a Bonus! */}
          <div className="lg:col-span-5 gsap-reveal">
            <h2 className="font-display font-extrabold uppercase text-[#0E4D36] text-[clamp(2.5rem,4.8vw,3.75rem)] leading-[0.88] tracking-tight">
              SUBSCRIBE &amp;
            </h2>
            <p className="font-script text-[#F26522] text-3xl sm:text-4xl -mt-2 mb-3">
              Get a Bonus!
            </p>
            <p className="text-xs sm:text-sm text-[#12231B]/80 mb-5">
              Sign up to get <strong>2 free smoothies</strong> with your first order.
            </p>

            {subscribed ? (
              <div className="rounded-2xl bg-[#0E4D36] text-[#FAF7E8] p-4 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C8F135] shrink-0" />
                <p className="text-xs sm:text-sm">
                  Welcome! Your <strong>2 free smoothies</strong> voucher has been sent to{' '}
                  <strong>{email}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div className="flex items-center bg-white rounded-full border border-[#12231B]/20 p-1 shadow-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Your email address"
                    className="flex-1 bg-transparent px-4 py-2 text-xs sm:text-sm text-[#12231B] placeholder:text-[#12231B]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#C8F135] hover:bg-[#B8E220] text-[#0E4D36] font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <p className="text-xs text-[#F26522] font-medium mt-2 pl-3">{emailError}</p>
                )}
              </form>
            )}
          </div>

          {/* Right: Scalloped Lime Founder Quote Card */}
          <div className="lg:col-span-7 gsap-reveal">
            <div className="scalloped-lime-box p-4 sm:p-5 rounded-3xl shadow-md">
              <div className="bg-[#0E4D36] text-[#FAF7E8] rounded-2xl p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7">
                  <blockquote className="text-xs sm:text-sm leading-relaxed text-[#FAF7E8]/95">
                    &ldquo;I created Fresh Fitness Food because I couldn&apos;t find meals that were
                    healthy, tasty and convenient all in one. Now, we help thousands live simpler —
                    and better.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-xs font-bold text-[#C8F135]">
                    — Lisa Williams,
                    <span className="block text-[#FAF7E8]/80 font-normal">
                      Founder of Fresh Fitness Food
                    </span>
                  </p>
                </div>

                <div className="sm:col-span-5">
                  <div className="h-44 sm:h-48 rounded-xl overflow-hidden border-2 border-[#C8F135]">
                    <SmartImage
                      src={ASSETS.founderPortrait}
                      alt="Lisa Williams, Founder of Fresh Fitness Food"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Brand Footer */}
      <footer className="bg-[#0E4D36] text-[#FAF7E8] py-8 px-4 sm:px-8 border-t border-white/10">
        <div className="max-w-[1220px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 font-display uppercase tracking-wider font-extrabold text-base">
            <span>FRESH</span>
            <span className="font-script text-[#C8F135] lowercase text-lg">Fitness</span>
            <span>FOOD</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-[#FAF7E8]/80">
            <a href="#stories" className="hover:text-[#C8F135] transition-colors">
              True Stories
            </a>
            <a href="#how-it-works" className="hover:text-[#C8F135] transition-colors">
              How It Works
            </a>
            <a href="#plans" className="hover:text-[#C8F135] transition-colors">
              Plans
            </a>
            <a href="#meal-preview" className="hover:text-[#C8F135] transition-colors">
              Meal Preview
            </a>
            <a href="#faqs" className="hover:text-[#C8F135] transition-colors">
              FAQs
            </a>
          </div>

          <p className="text-[#FAF7E8]/65">
            &copy; {new Date().getFullYear()} Fresh Fitness Food. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
