import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-trends-usa.com'),
  title: {
    default: 'IPTV Trends USA | 57,000+ Channels in 4K',
    template: '%s | IPTV Trends USA',
  },
  description:
    'IPTV Trends USA: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['iptv trends usa', 'iptv usa', 'iptv 4k 8k usa', 'iptv free trial', 'nfl iptv', 'ufc ppv iptv', 'premium iptv'],
  alternates: {
    canonical: 'https://iptv-trends-usa.com/',
    languages: { en: 'https://iptv-trends-usa.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-trends-usa.com/',
    siteName: 'IPTV Trends USA',
    title: 'IPTV Trends USA | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-trends-usa.jpg', width: 1600, height: 900, alt: 'Watch premium IPTV in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV Trends USA | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-trends-usa.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-trends-usa.svg', type: 'image/svg+xml' }], apple: '/logo-trends-usa.svg' },
  robots: { index: true, follow: true },
  other: { 'msvalidate.01': 'E37583D7AAC066138F23618DBD2D9E87' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
