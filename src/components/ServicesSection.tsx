import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Construction,
  HardHat,
  Layers,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ProjectType, type ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (projectType: ProjectType) => void;
}

function ServiceMedia({ service }: { service: ServiceItem }) {
  const [imgError, setImgError] = useState(false);

  if (!service.image || imgError) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-slate-900 p-6 text-slate-300">
        <HardHat className="h-8 w-8 text-amber-400" aria-hidden="true" />
        <span className="mt-2 font-display text-sm font-bold text-white text-center">
          {service.title}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
      <img
        src={service.image}
        alt={service.imageAlt ?? service.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

function SecondaryServiceIcon({ id }: { id: string }) {
  const cls = 'h-5 w-5 text-slate-900';
  if (id === 'tower-hire') return <Layers className={cls} aria-hidden="true" />;
  if (id === 'suspended-access') return <Building2 className={cls} aria-hidden="true" />;
  if (id === 'traditional') return <Construction className={cls} aria-hidden="true" />;
  return <Wrench className={cls} aria-hidden="true" />;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const featuredServices = SERVICES.filter((s) => s.featured);
  const specialistServices = SERVICES.filter((s) => !s.featured);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-600">
            Scaffolding Services
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Built Around Your Property, Trade &amp; Schedule
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            From tight residential conservatory bridges to commercial builds and
            weatherproof temporary roofs, every lift is planned for clean access and
            minimal disruption.
          </p>
        </div>

        {/* Row 1: 3 Featured Photographic Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300"
            >
              <ServiceMedia service={service} />

              <div className="flex flex-1 flex-col p-6">
                <div className="text-xs font-semibold text-slate-500 tabular-nums">
                  {service.number}. {service.projectType}
                </div>
                <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-4 text-xs text-slate-500">
                  {service.highlights.join(' · ')}
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.projectType)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-slate-900 transition-colors hover:text-amber-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    <span>Quote for {service.projectType}</span>
                    <ArrowRight className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: 3 Specialist & Traditional Access Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {specialistServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col rounded-lg border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white">
                  <SecondaryServiceIcon id={service.id} />
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {service.number}. {service.categoryLabel ?? service.projectType}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 leading-snug">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>

              <div className="mt-4 text-xs text-slate-500">
                {service.highlights.join(' · ')}
              </div>

              <div className="mt-5 border-t border-slate-200/80 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectService(service.projectType)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-slate-900 transition-colors hover:text-amber-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  <span>{service.ctaLabel ?? `Quote for ${service.projectType}`}</span>
                  <ArrowRight className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
