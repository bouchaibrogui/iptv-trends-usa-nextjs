import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Disclaimer for IPTV Trends USA: an independent review and guide website. Not affiliated with IPTV Trends or any channel, league or streaming service named here.',
  alternates: { canonical: 'https://iptv-trends-usa.com/disclaimer', languages: { en: 'https://iptv-trends-usa.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Disclaimer', '/disclaimer')} />
      <h1 className="text-4xl font-bold text-slate-900">Disclaimer</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        IPTV Trends USA is an independent review and guide website. We write guides, comparisons and reviews about IPTV services for viewers in the United States. We are <strong className="text-slate-900">not affiliated with IPTV Trends</strong>, and we are not affiliated with, endorsed by or sponsored by any channel, league, team, broadcaster or streaming service named on this site — including the NFL, NBA, MLB, ESPN, FOX, CBS, NBC, ABC, Fubo, Sling TV, Roku, Amazon, Samsung or LG. Trademarks and brand names belong to their owners and are used here only to identify the services we write about.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">What this site is — and is not</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site does not host, stream or distribute any television channels, live events, movies or series. We do not sell access to any third-party service&apos;s streams. The subscription described on this site is our own IPTV service, sold through WhatsApp activation, with a free 24-hour trial so you can test it on your own devices before you pay anything.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Accuracy of the information</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Channel lists, prices, sports schedules and device guides change over time. We update our pages regularly, but we cannot guarantee that every detail is current at the moment you read it. Prices on the <Link href="/plans" className="font-semibold text-brand-dark underline underline-offset-2">Plans page</Link> are the prices that apply. If a channel or feature matters to you, ask us on WhatsApp before you subscribe and we will confirm it for you.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Sports and schedules</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Game times, broadcast networks and blackout rules are set by the leagues and broadcasters, not by us. Kickoff times shown in our guides are given in Eastern Time and can change. Always check the official schedule for the game you want to watch.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your responsibility</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You are responsible for using any IPTV service in line with the laws where you live and with the terms of the apps and devices you use. If you are unsure whether a service is right for you, use the free 24-hour trial first — it costs nothing and needs no card details.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Contact</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Questions about this disclaimer? Message us on WhatsApp at +212 604 034 330 or email <a href="mailto:info@iptv-trends-usa.com" className="font-semibold text-brand-dark underline underline-offset-2">info@iptv-trends-usa.com</a>.
      </p>
    </article>
  );
}
