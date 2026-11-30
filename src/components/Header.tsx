'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      {/* Sticky trial banner — trial-only by design (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#dc2626] via-[#b91c1c] to-[#7f1d1d] px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <Link href="/" className="flex items-center" aria-label="IPTV Trends USA home">
            <Image src="/logo-trends-usa.svg" alt="IPTV Trends USA logo" width={190} height={43} className="h-10 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`text-sm font-semibold tracking-wide ${pathname === n.href ? 'text-white underline decoration-[#dc2626] decoration-2 underline-offset-4' : 'text-slate-300 hover:text-white'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          {/* Header CTAs — stacked: Buy on top, Free Trial underneath. */}
          <div className="hidden w-44 flex-col gap-1.5 sm:flex">
            <a href={BUY_LINK} className="grad-btn rounded-lg px-4 py-1.5 text-center text-xs font-bold text-white">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="rounded-lg border border-white/60 px-4 py-1.5 text-center text-xs font-bold text-white hover:bg-white/10">
              FREE TRIAL
            </a>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-white/30 px-3 py-2 text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="border-t border-white/10 bg-navy-deep px-4 py-3 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-slate-200">
                {n.label}
              </Link>
            ))}
            <CtaPair className="mt-3 max-w-xs" tone="dark" buyLabel="Buy Now" trialLabel="Free Trial" />
          </nav>
        )}
      </div>
    </header>
  );
}
