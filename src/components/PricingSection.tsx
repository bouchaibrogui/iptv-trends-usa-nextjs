'use client';

import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, waLink } from '@/lib/site';

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M12 2.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 8.8l6.1-.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  const popular = badge === 'MOST POPULAR';
  return (
    <article className={`overflow-hidden rounded-2xl border-2 bg-white shadow-sm ${popular ? 'pulse-glow border-brand' : 'border-slate-200'}`}>
      <div className={`flex items-center justify-between px-6 py-4 ${popular ? 'bg-gradient-to-r from-[#dc2626] to-[#7f1d1d] text-white' : 'bg-navy-deep text-white'}`}>
        <h3 className="font-display text-2xl font-bold uppercase tracking-wide">{name}</h3>
        {badge && (
          <span className="flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#b91c1c]">
            <Star />{badge}
          </span>
        )}
      </div>
      <div className="flex flex-col p-6">
        {perMonth && <p className="text-xs font-semibold text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className="mt-2 flex items-start text-navy">
          <span className="mt-2 text-lg font-bold text-brand">$</span>
          <span className="font-display text-6xl font-bold leading-none">{whole}</span>
          <span className="mt-2 text-lg font-bold">.{cents}</span>
        </p>
        <ul className="mt-5 flex-1 space-y-1.5 text-sm text-slate-600">
          {features.map((f) => <li key={f}><span className="font-bold text-brand">★</span> {f}</li>)}
        </ul>
        {/* Buy on top, Free Trial directly underneath — always stacked, never one alone. */}
        <CtaPair
          className="mt-6"
          buyHref={waLink(`I want to buy the ${tier} ${name} plan ($${price}).`)}
          buyLabel={`Buy Now — $${price.toFixed(2)}`}
          trialLabel="Start Free Trial"
        />
        <p className="mt-3 text-center text-xs text-slate-500">Try free for 24h first, or subscribe straight away — both are one click.</p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden (same fix as 4kmediatv.com).
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-lg px-5 py-2 text-sm font-bold ${!premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-lg px-5 py-2 text-sm font-bold ${premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={premium}><Star />PREMIUM</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
      <p className="mt-6 text-center text-sm text-slate-500">
        Still unsure? <a href={TRIAL_LINK} className="font-bold text-brand-dark">Start a free 24-hour trial</a> — no card details needed.
      </p>
    </section>
  );
}
