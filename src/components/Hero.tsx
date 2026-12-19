import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

interface HeroProps {
  onQuoteClick: () => void;
}

export function Hero({ onQuoteClick }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-900 text-white"
    >
      {/* Background Photography with Measured Contrast Scrim & Architectural Dark-Slate Fallback */}
      <div className="absolute inset-0" aria-hidden="true">
        {!imageFailed ? (
          <img
            src={BUSINESS.heroImage}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div
            className="h-full w-full bg-slate-900"
            style={{
              backgroundImage:
                'radial-gradient(circle at 80% 30%, rgba(245, 158, 11, 0.14), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 48px 48px, 48px 48px',
            }}
          />
        )}
        {/* Strong directional slate scrim ensures WCAG AA+ text contrast across mobile and desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Requested Trust Pill */}
          <p className="mb-6 inline-block max-w-full rounded-md border border-amber-400/35 bg-slate-950/75 px-3.5 py-2 text-xs font-medium leading-relaxed text-slate-100 backdrop-blur-sm sm:text-sm">
            <span className="font-bold text-amber-400 tabular-nums">5.0★</span>{' '}
            <span>Rated on Yell (16 Reviews)</span>
            <span className="mx-1.5 text-slate-400" aria-hidden="true">•</span>
            <span className="whitespace-nowrap">Open 24 Hours</span>
            <span className="mx-1.5 text-slate-400" aria-hidden="true">•</span>
            <span className="whitespace-nowrap">Coulsdon &amp; Surrey</span>
          </p>

          <h1
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            style={{ textWrap: 'balance' }}
          >
            Fast, Safe Scaffolding Across Coulsdon &amp; Surrey
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Domestic, commercial, and specialist access scaffolding by Billy and the
            team—erected quickly, tidily, and around your schedule.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-base font-bold text-slate-950 transition-colors hover:bg-amber-400 active:bg-amber-600 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-slate-500/80 bg-slate-900/70 px-6 py-3 text-base font-semibold text-white tabular-nums backdrop-blur-sm transition-colors hover:border-white hover:bg-slate-800/80 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <Phone className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>

          {/* Grounded Local Context Line */}
          <p className="mt-7 text-xs text-slate-300 sm:text-sm">
            Based at Star Rock Lane, Chipstead, Coulsdon (CR5 3QD)
            <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
            No-obligation local quotes
          </p>
        </div>
      </div>
    </section>
  );
}
