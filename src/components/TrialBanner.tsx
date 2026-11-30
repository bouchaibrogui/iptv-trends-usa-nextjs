import CtaPair from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card details needed, no risk, no pressure. See it with your own eyes, then subscribe only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-3xl bg-navy-deep p-8 text-center sm:p-10">
        <p className="text-sm font-bold tracking-[0.25em] text-red-400">★ TRY BEFORE YOU PAY ★</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">{text}</p>
        {/* Buy on top, Free Trial directly underneath. */}
        <CtaPair
          className="mx-auto mt-6 max-w-sm"
          tone="dark"
          buyLabel="Buy Now"
          trialLabel="START MY FREE 24-HOUR TRIAL — NO CARD NEEDED"
        />
        <p className="mt-4 text-xs text-slate-400">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
