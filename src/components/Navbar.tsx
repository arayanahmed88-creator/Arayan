import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/siteData';

interface NavbarProps {
  onQuoteClick: () => void;
}

export function Navbar({ onQuoteClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileQuote = () => {
    setMobileMenuOpen(false);
    onQuoteClick();
  };

  return (
    <>
      {/* Slim Top Preview Bar (scrolls away cleanly so mobile sticky height stays compact) */}
      <div className="bg-slate-950 text-slate-300 border-b border-slate-800 px-4 py-2 text-center text-xs sm:text-[13px] leading-snug">
        <div className="mx-auto max-w-7xl">
          Website Preview Concept — Built for Billy &amp; the Coming Fast Scaffolding Team
        </div>
      </div>

      {/* Sticky Main Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-sm font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-base lg:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            {BUSINESS.name}
          </a>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Direct Phone + Primary Quote CTA */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap shrink-0 transition-colors hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              <Phone className="h-4 w-4 text-amber-500 shrink-0" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onQuoteClick}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400 active:bg-amber-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Get a Free Quote
            </button>

            {/* Mobile Quick Call + Menu Toggle (44px+ touch targets) */}
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-900 transition-colors hover:bg-slate-50 sm:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              <Phone className="h-5 w-5 text-amber-600" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-900 transition-colors hover:bg-slate-50 lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-50 hover:text-slate-950"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-200 pt-4">
              <a
                href={BUSINESS.phoneHref}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-900 tabular-nums"
              >
                <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleMobileQuote}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
