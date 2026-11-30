import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for IPTV Trends USA: how subscriptions, the free 24-hour trial, fair use and refunds work, and what we expect from customers.',
  alternates: { canonical: 'https://iptv-trends-usa.com/terms', languages: { en: 'https://iptv-trends-usa.com/terms' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Terms of Service', '/terms')} />
      <h1 className="text-4xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-4 leading-relaxed text-slate-600">Last updated: 29 November 2026. By using this website or buying a subscription from IPTV Trends USA, you agree to these terms.</p>
      <h2 className="mt-8 text-2xl text-slate-900">The service</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        IPTV Trends USA sells IPTV subscriptions for personal, household viewing: live channels, movies and series delivered over the internet to the devices covered by your plan. A 1-device plan covers one device at a time; 2-, 3- and 4-device annual plans cover that many devices at the same time. Subscriptions are activated after payment, or after a free 24-hour trial if you choose to test first.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Free 24-hour trial</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The trial lasts 24 hours, includes every channel and feature of the Premium plan, and needs no card details. One trial per household. When the trial ends, nothing is charged — you only pay if you choose a plan and message us to subscribe.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Fair use</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>Use the service for your own household only. Do not resell, share or publish your login details.</li>
        <li>Do not use the service to record, restream or redistribute channels or events.</li>
        <li>Keep your player app and device software up to date so the service works as intended.</li>
        <li>If we find a subscription shared far beyond its device limit, we may pause it and contact you first.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">Availability</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Channels, sports rights and the movie and series library change over time, and individual channels can go down for maintenance. We work to keep the service stable, especially on big game nights, and our support team answers on WhatsApp 24/7 when something needs fixing. We do not guarantee that any single channel or event will always be available.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Payments and refunds</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Prices are shown on the <Link href="/plans" className="font-semibold text-brand-dark underline underline-offset-2">Plans page</Link> in US dollars. Refunds follow our <Link href="/refund-policy" className="font-semibold text-brand-dark underline underline-offset-2">Refund Policy</Link>: if the service does not work and support cannot fix it, you can ask for a refund.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Changes</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We may update these terms when the service changes. The version on this page is the one that applies. Questions? Message us on WhatsApp at +212 604 034 330 or email info@iptv-trends-usa.com.
      </p>
    </article>
  );
}
