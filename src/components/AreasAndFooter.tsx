import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS, SERVICE_AREAS } from '../data/siteData';

interface AreasAndFooterProps {
  onSelectArea: (areaName: string) => void;
}

export function AreasAndFooter({ onSelectArea }: AreasAndFooterProps) {
  return (
    <>
      {/* Areas Covered Section */}
      <section
        id="areas"
        aria-labelledby="areas-heading"
        className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-amber-600">
                Surrey &amp; South London Coverage
              </p>
              <h2
                id="areas-heading"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Areas We Cover From Our Chipstead Base
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Working daily across Chipstead, Coulsdon, Purley, Banstead, Croydon,
                Caterham, Redhill, Sutton &amp; across Surrey.
              </p>
            </div>

            <div className="text-sm font-medium text-slate-700 tabular-nums">
              Base: Star Rock Lane, CR5 3QD
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
            {SERVICE_AREAS.map((area) => (
              <button
                key={area.name}
                type="button"
                onClick={() => onSelectArea(area.name)}
                className="group flex flex-col items-start rounded-lg border border-slate-200 bg-white p-4 text-left transition-colors hover:border-amber-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-slate-900 group-hover:text-amber-700">
                    {area.name}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    {area.postcodePrefix}
                  </span>
                </div>
                <span className="mt-1 text-xs text-slate-500">{area.detail}</span>
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm text-slate-600">
            Outside these towns? We regularly erect domestic and commercial
            scaffolding right across Surrey — call{' '}
            <a
              href={BUSINESS.phoneHref}
              className="font-semibold text-slate-900 underline decoration-amber-500 underline-offset-4 tabular-nums hover:text-amber-700"
            >
              {BUSINESS.phoneDisplay}
            </a>{' '}
            to check availability.
          </p>
        </div>
      </section>

      {/* Dark Slate Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Address */}
            <div className="md:col-span-5">
              <div className="font-display text-lg font-extrabold tracking-tight text-white">
                {BUSINESS.name}
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                Fast, safe domestic, commercial, and specialist access scaffolding
                across Coulsdon, Chipstead, and Surrey. Open 24 hours.
              </p>
              <div className="mt-4 flex items-start gap-2.5 text-sm text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-white">Navigation</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-amber-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold text-white">
                Direct Contact
              </h3>
              <ul className="mt-3 space-y-3 text-sm">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-white tabular-nums transition-colors hover:text-amber-400"
                  >
                    <Phone className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.emailHref}
                    className="inline-flex items-center gap-2 break-all text-slate-300 transition-colors hover:text-amber-400"
                  >
                    <Mail className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>{BUSINESS.email}</span>
                  </a>
                </li>
                <li className="text-slate-400">
                  {BUSINESS.hours} · 5.0★ Rated on Yell (16 Reviews)
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Demo concept prepared for Coming Fast Scaffolding — details and
              certifications can be updated before launch.
            </p>
            <p className="shrink-0 text-slate-500">
              Chipstead, Coulsdon, CR5 3QD
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
