import { Award, Clock, FileCheck2, ShieldCheck } from 'lucide-react';
import { CREDENTIALS, type CredentialItem } from '../data/siteData';

function CredentialIcon({ icon }: { icon: CredentialItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-slate-900';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'filecheck':
      return <FileCheck2 className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
  }
}

export function CredentialsStrip() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-slate-200 bg-slate-50 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="credentials-heading"
            className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
            style={{ textWrap: 'balance' }}
          >
            Accredited, Insured &amp; Ready When You Are
          </h2>
          <p className="text-sm text-slate-600">
            Compliant UK scaffolding erected safely on domestic and commercial sites.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIALS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-amber-400">
                <CredentialIcon icon={item.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-snug">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
