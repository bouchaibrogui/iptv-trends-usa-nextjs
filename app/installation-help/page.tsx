import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import CtaPair from '@/components/CtaPair';
import Link from 'next/link';
import { DEVICES, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Installation Help — 13 Devices',
  description:
    'Free installation help for 13 devices: Firestick, Smart TV, Android, iPhone, Apple TV, Mac, Windows, MAG, Enigma2, Formuler, Shield and Roku. Support 24/7.',
  alternates: { canonical: 'https://iptv-trends-usa.com/installation-help', languages: { en: 'https://iptv-trends-usa.com/installation-help' } },
};

export default function InstallationHelpPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Installation Help', '/installation-help')} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Installation help</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Free remote installation on all 13 of these devices. Our team speaks English — pick your device and follow the guide, or send a message and we install it for you.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DEVICES.map((d) => (
          <article key={d.id} className="card p-6">
            <h2 className="text-lg text-slate-900">{d.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{d.note}</p>
            <p className="mt-2 text-sm"><span className="font-semibold text-brand-dark">App:</span> <span className="text-slate-600">{d.app}</span></p>
            {/* Buy on top, Free Trial directly underneath; guide + install help stay below as secondary links. */}
            <CtaPair className="mt-4" buyLabel="Buy Now" trialLabel="Free 24h Trial" />
            <div className="mt-3 flex gap-2">
              <Link href="/install" className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-900">VIEW GUIDE</Link>
              <a href={waLink(`Hello IPTV Trends USA, please help me install IPTV on my ${d.name}.`)} className="grad-btn flex-1 rounded-lg px-3 py-2 text-center text-xs font-bold">FREE INSTALLATION</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
