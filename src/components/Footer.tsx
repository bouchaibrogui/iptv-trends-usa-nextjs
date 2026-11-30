import Image from 'next/image';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-200">
      {/* Footer CTA band — stacked: Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10 px-4 py-10 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-red-400">★ TRY IT FREE FIRST — OR BUY NOW ★</p>
        <h2 className="mx-auto mt-2 max-w-xl font-display text-4xl font-bold text-white">See it on your own TV tonight</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">24 hours free, no card details needed — or subscribe straight away and start watching.</p>
        <CtaPair className="mx-auto mt-6 max-w-sm" tone="dark" buyLabel="Buy Now" trialLabel="Start Free 24-Hour Trial" />
        <p className="mt-4 text-xs text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Image src="/logo-trends-usa.svg" alt="IPTV Trends USA logo" width={190} height={43} className="h-10 w-auto" loading="lazy" />
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
          <p className="mt-4 text-sm"><a href={waLink('Hello IPTV Trends USA, I need help.')} className="font-bold text-white hover:underline">WhatsApp 24/7</a> · {WHATSAPP_DISPLAY}</p>
          <p className="mt-1 text-sm"><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></p>
        </div>
        <nav aria-label="Explore">
          <h2 className="font-display text-2xl font-bold text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link href="/about" className="hover:text-white">About IPTV Trends USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-display text-2xl font-bold text-white">Support</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-300">
        <p>IPTV Trends USA is an independent review and guide website. Not affiliated with IPTV Trends, and not affiliated with any channel, league, team or streaming service named on this site.</p>
        <p className="mt-2">© 2026 IPTV Trends USA. All rights reserved. &nbsp;·&nbsp; <Link href="/disclaimer" className="underline hover:text-white">Disclaimer</Link> &nbsp;·&nbsp; <Link href="/privacy-policy" className="underline hover:text-white">Privacy policy</Link> &nbsp;·&nbsp; <Link href="/terms" className="underline hover:text-white">Terms of service</Link></p>
      </div>
    </footer>
  );
}
