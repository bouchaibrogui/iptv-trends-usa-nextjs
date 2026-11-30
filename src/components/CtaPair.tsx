import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * The site-wide CTA pair: Buy ALWAYS on top, Free Trial directly underneath.
 * Every CTA group on the site uses this component so the order can never
 * drift back to trial-first or a lone button.
 * tone="dark" is for navy/dark backgrounds (trial button = white outline).
 */
export default function CtaPair({
  buyHref = BUY_LINK,
  buyLabel = 'Buy Now',
  trialLabel = 'Start Free 24-Hour Trial',
  tone = 'light',
  className = '',
}: {
  buyHref?: string;
  buyLabel?: string;
  trialLabel?: string;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a
        href={buyHref}
        className="grad-btn rounded-xl px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-red-900/20 hover:brightness-110 sm:text-base"
      >
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={
          tone === 'dark'
            ? 'rounded-xl border-2 border-white/70 px-6 py-3 text-center text-sm font-bold text-white hover:bg-white/10 sm:text-base'
            : 'rounded-xl border-2 border-navy/25 px-6 py-3 text-center text-sm font-bold text-navy hover:bg-navy hover:text-white sm:text-base'
        }
      >
        {trialLabel}
      </a>
    </div>
  );
}
