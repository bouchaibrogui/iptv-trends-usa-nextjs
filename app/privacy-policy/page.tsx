import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for IPTV Trends USA: what information we collect when you contact us on WhatsApp or email, and how we use it. We do not sell your data.',
  alternates: { canonical: 'https://iptv-trends-usa.com/privacy-policy', languages: { en: 'https://iptv-trends-usa.com/privacy-policy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Privacy Policy', '/privacy-policy')} />
      <h1 className="text-4xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">Last updated: 29 November 2026.</p>
      <h2 className="mt-8 text-2xl text-slate-900">What we collect</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        When you contact us on WhatsApp or by email at info@iptv-trends-usa.com, we receive the information you send us: your name, your message, your phone number or email address, and — only if you subscribe — the device details needed to activate your service, such as a MAC address or player key. When you browse this site, our hosting provider may log basic technical data such as your IP address, browser type and the pages you visit, as most websites do.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">How we use it</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>To answer your questions and provide support on WhatsApp and email.</li>
        <li>To activate your free 24-hour trial or paid subscription.</li>
        <li>To fix problems with your service and improve the website.</li>
        <li>To process refunds where they apply under our Refund Policy.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">What we do not do</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We do not sell, rent or share your personal information with advertisers or data brokers. We do not run accounts or passwords on this website — there is no sign-up form and no stored login. Payment details are handled by the payment provider you pay through, not stored on our servers.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Cookies and third parties</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site uses only the cookies and local storage needed for it to work. Links to WhatsApp, YouTube or other outside services open those services&apos; own pages, which have their own privacy policies.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your rights</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You can ask us at any time to show you the personal information we hold about you, correct it, or delete it. Message us on WhatsApp at +212 604 034 330 or email info@iptv-trends-usa.com and we will answer within a few business days.
      </p>
    </article>
  );
}
