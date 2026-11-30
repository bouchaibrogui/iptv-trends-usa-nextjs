import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import CtaPair from '@/components/CtaPair';
import PricingSection from '@/components/PricingSection';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ, TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV Trends USA | 57,000+ Channels in 4K',
  },
  description:
    'IPTV Trends USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://iptv-trends-usa.com/', languages: { en: 'https://iptv-trends-usa.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Trends USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-trends-usa.com/hero-trends-usa.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Trends USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV Trends USA',
  url: 'https://iptv-trends-usa.com/',
  logo: 'https://iptv-trends-usa.com/logo-trends-usa.svg',
  description: 'IPTV Trends USA subscription for viewers in the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-trends-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@iptv-trends-usa.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="flex items-center gap-2 text-sm font-bold tracking-[0.25em] text-brand"><span className="inline-block h-0.5 w-8 bg-[#dc2626]" aria-hidden="true" />{kicker}</p>
      <h2 className="mt-2 font-display text-5xl font-bold leading-none text-slate-900">{title}</h2>
      {sub && <p className="mt-3 text-slate-500">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — centred, navy, full-bleed image; tonight's schedule as a strip below the CTAs */}
      <section className="relative overflow-hidden bg-navy-deep">
        <Image
          src="/hero-trends-usa.jpg"
          alt="IPTV Trends USA — 4K sports and movies at home"
          fill
          className="kenburns object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/60 to-navy-deep" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:py-24">
          <p className="text-xs font-bold tracking-[0.3em] text-red-400 sm:text-sm">★ MORE THAN 185,000+ STREAMS ★</p>
          <h1 className="mt-4 font-display text-6xl font-bold leading-[0.95] tracking-wide text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] sm:text-7xl lg:text-8xl">
            Watch America&apos;s <span className="text-[#ef4444]">IPTV Trends</span>
            <span className="mt-2 block text-[0.42em] font-semibold leading-tight tracking-wide text-white/90">— USA channels &amp; sports in 4K &amp; 8K</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try it free first: no risk, no card, no pressure — see the channels and the quality with your own eyes for 24 hours, and pay only when you are 100% convinced.
          </p>
          {/* Buy on top, Free Trial directly underneath. */}
          <CtaPair className="mx-auto mt-8 max-w-sm" tone="dark" buyLabel="Buy Now" trialLabel="Start Your 24-Hour Free Trial" />
          <p className="mt-4 text-sm text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Support on WhatsApp &nbsp;•&nbsp; ✓ Cancel anytime</p>
          <div className="mt-12 border-t border-white/15 pt-6" aria-label="Tonight on TV">
            <p className="text-xs font-bold tracking-[0.3em] text-red-400">★ TONIGHT ON TV ★</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {TONIGHT.map((t) => (
                <li key={t.ch + t.time} className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-left text-sm text-white">
                  <span className="font-bold text-red-300">{t.time}</span> · <span className="font-bold">{t.ch}</span> — <span className="text-slate-300">{t.show}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm"><a href={TRIAL_LINK} className="font-bold text-white underline decoration-[#dc2626] decoration-2 underline-offset-4">Watch it free tonight →</a></p>
          </div>
        </div>
      </section>

      {/* PRICING — straight after the hero (siblings put stats + marquee first) */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHead kicker="OUR IPTV PLANS" title="Pick your plan" sub="Try free for 24 hours first, or subscribe straight away — every card has both buttons, one click on WhatsApp." />
        <div className="mt-8"><PricingSection /></div>
      </section>

      {/* WHY US — numbered rows, not cards */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <SectionHead kicker="WHY IPTV TRENDS USA" title="Why viewers switch" />
          <ol className="mt-10">
            {[
              ['01', 'Premium sports & PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
              ['02', 'True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
              ['03', 'Support on WhatsApp', 'A real person answers on WhatsApp, in English — including free remote installation.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-5 border-t border-slate-200 py-6 first:border-t-0 first:pt-0 last:pb-0 sm:gap-8">
                <span className="font-display text-6xl font-bold leading-none text-[#dc2626]">{n}</span>
                <span>
                  <h3 className="font-display text-3xl font-bold text-slate-900">{t}</h3>
                  <p className="mt-1 max-w-2xl text-slate-500">{d}</p>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STATS — navy band, white counters */}
      <section className="bg-navy-deep" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 lg:grid-cols-4">
          <Counter dark value={57000} suffix="+" label="Live channels" />
          <Counter dark value={185000} suffix="+" label="Movies & series" />
          <Counter dark value={49000} suffix="+" label="Series in the library" />
          <Counter dark value={24} suffix="/7" label="Support on WhatsApp" />
        </div>
      </section>

      {/* CHANNEL MARQUEE */}
      <section className="overflow-hidden border-b border-slate-200 py-4" aria-label="Channels">
        <div className="marquee-track gap-8">
          {[...CHANNELS, ...CHANNELS].map((c, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-navy"><span className="text-[#dc2626]">★</span>{c}</span>
          ))}
        </div>
      </section>

      {/* TRUST — split: pitch + stacked CTAs left, checklist right */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead kicker="TRY BEFORE YOU PAY" title="Try it free. Pay nothing." sub="Test free for 24 hours and get 100% convinced — only then subscribe. Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed." />
            <CtaPair className="mt-8 max-w-sm" buyLabel="Buy Now" trialLabel="START MY FREE TRIAL" />
          </div>
          <ul className="space-y-4">
            {[
              ['No card details needed', 'Start the free trial with no payment information.'],
              ['Free 24-hour trial', 'Test everything free for 24 hours before you pay — no card details needed.'],
              ['Support on WhatsApp', 'A real person replies on WhatsApp, including free remote installation.'],
              ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#dc2626] font-bold text-white">✓</span>
                <span>
                  <span className="block font-display text-2xl font-bold text-slate-900">{t}</span>
                  <span className="mt-0.5 block text-sm text-slate-500">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ — two columns: heading + CTAs left, questions right */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead kicker="QUESTIONS" title="Frequently asked questions" sub="Everything viewers ask before they start — trial, plans, devices, refunds." />
            <CtaPair className="mt-8 max-w-sm" buyLabel="Buy Now" trialLabel="START MY FREE TRIAL" />
          </div>
          <div className="space-y-4">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST GUIDES — horizontal rows, not a card grid */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHead kicker="PREMIUM IPTV GUIDES" title="Latest premium guides" sub={`${ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.`} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featured.map((a) => (
            <article key={a.slug} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-brand/60 hover:shadow-md">
              <Link href={`/blog/${a.slug}`} className="block shrink-0">
                <Image src={a.image} alt={a.title} width={240} height={135} loading="lazy" className="h-24 w-36 rounded-xl object-cover sm:h-28 sm:w-44" />
              </Link>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-brand">★ {a.keyword || 'IPTV'}</p>
                <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-slate-900">
                  <Link href={`/blog/${a.slug}`} className="hover:text-brand-dark">{a.title}</Link>
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{a.metaDescription}</p>
                <Link href={`/blog/${a.slug}`} className="mt-2 inline-block text-sm font-bold text-brand-dark">Read the guide →</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>
    </>
  );
}
