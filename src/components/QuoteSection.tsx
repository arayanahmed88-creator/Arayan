import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS, PROJECT_TYPES, type ProjectType } from '../data/siteData';
import {
  createQuoteSummary,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
  type QuoteSubmissionSummary,
} from '../utils/quoteValidation';

interface QuoteSectionProps {
  preselectedProjectType: ProjectType | null;
  preselectedAreaNote: string | null;
}

const INITIAL_VALUES: QuoteFormValues = {
  fullName: '',
  phone: '',
  postcode: '',
  projectType: 'Domestic',
  notes: '',
};

export function QuoteSection({
  preselectedProjectType,
  preselectedAreaNote,
}: QuoteSectionProps) {
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedSummary, setSubmittedSummary] =
    useState<QuoteSubmissionSummary | null>(null);

  useEffect(() => {
    if (preselectedProjectType) {
      setSubmittedSummary(null);
      setValues((prev) => ({ ...prev, projectType: preselectedProjectType }));
      setErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  }, [preselectedProjectType]);

  useEffect(() => {
    if (preselectedAreaNote) {
      setSubmittedSummary(null);
      setValues((prev) => ({
        ...prev,
        notes: prev.notes.trim()
          ? prev.notes
          : `Property in ${preselectedAreaNote}. `,
      }));
    }
  }, [preselectedAreaNote]);

  const handleFieldChange = <K extends keyof QuoteFormValues>(
    field: K,
    value: QuoteFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuoteForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const summary = createQuoteSummary(values);
    setErrors({});
    setSubmittedSummary(summary);
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setErrors({});
    setValues({
      ...INITIAL_VALUES,
      projectType: preselectedProjectType ?? 'Domestic',
    });
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-600">
            Free Local Estimate
          </p>
          <h2
            id="quote-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Request a Free Scaffolding Quote
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Tell us a little about your property, access, and rough timescale. Billy
            or a member of the team will come back promptly with a clear, fair price.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Quote Form Column */}
          <div className="lg:col-span-7">
            {submittedSummary ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-emerald-300 bg-white p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 tabular-nums">
                      Quote Request Received · Ref {submittedSummary.reference}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Thanks, {submittedSummary.fullName} — we’ve got your details.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Billy or a member of the Coming Fast Scaffolding team will call
                      you back on{' '}
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {submittedSummary.phone}
                      </span>{' '}
                      to confirm site access and provide your free quote.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-slate-200 py-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Site Postcode</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                      {submittedSummary.postcode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Project Type</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {submittedSummary.projectType}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500">
                      Property &amp; Access Notes
                    </dt>
                    <dd className="mt-0.5 text-slate-700">{submittedSummary.notes}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400 tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Urgent job? Call {BUSINESS.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8"
              >
                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                    <span>
                      Please check the {errorCount}{' '}
                      {errorCount === 1 ? 'highlighted field' : 'highlighted fields'}{' '}
                      below before sending your quote request.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                          : 'border-slate-300 focus:border-slate-900 focus:ring-amber-400/40'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="e.g. 07807 854 703"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                          : 'border-slate-300 focus:border-slate-900 focus:ring-amber-400/40'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="postcode"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Postcode <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="postcode"
                      name="postcode"
                      type="text"
                      autoComplete="postal-code"
                      required
                      value={values.postcode}
                      onChange={(e) => handleFieldChange('postcode', e.target.value)}
                      placeholder="e.g. CR5 3QD"
                      aria-invalid={Boolean(errors.postcode)}
                      aria-describedby={errors.postcode ? 'postcode-error' : undefined}
                      className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm uppercase text-slate-900 tabular-nums placeholder:normal-case placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.postcode
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                          : 'border-slate-300 focus:border-slate-900 focus:ring-amber-400/40'
                      }`}
                    />
                    {errors.postcode && (
                      <p
                        id="postcode-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.postcode}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Project Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={(e) =>
                        handleFieldChange('projectType', e.target.value as ProjectType)
                      }
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'projectType-error' : undefined
                      }
                      className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        errors.projectType
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                          : 'border-slate-300 focus:border-slate-900 focus:ring-amber-400/40'
                      }`}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p
                        id="projectType-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.projectType}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Property &amp; Access Notes <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    required
                    value={values.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="e.g. mid-terrace, conservatory obstruction, pavement access, rough hire duration"
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? 'notes-error' : undefined}
                    className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.notes
                        ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                        : 'border-slate-300 focus:border-slate-900 focus:ring-amber-400/40'
                    }`}
                  />
                  {errors.notes && (
                    <p
                      id="notes-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.notes}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-amber-500 px-6 py-3 text-base font-bold text-slate-950 transition-colors hover:bg-amber-400 active:bg-amber-600 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                  >
                    Send Free Quote Request
                  </button>
                  <p className="text-xs text-slate-500">
                    No obligation · Direct response from Billy &amp; the local crew
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Side Direct Contact Box */}
          <aside className="rounded-lg bg-slate-900 p-6 text-white sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold text-amber-400">
              Speak Directly With the Team
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
              Direct Contact Details
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Need an urgent scaffold lift, site visit, or quick ballpark price? Call
              Billy and the team directly any time.
            </p>

            <dl className="mt-6 space-y-4 border-t border-slate-800 pt-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-800 text-amber-400">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-slate-400">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-display text-lg font-bold text-white tabular-nums transition-colors hover:text-amber-400"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-800 text-amber-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-slate-400">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS.emailHref}
                      className="break-all text-sm font-semibold text-white transition-colors hover:text-amber-400"
                    >
                      {BUSINESS.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-800 text-amber-400">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-slate-400">Hours</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">
                    {BUSINESS.hours}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-800 text-amber-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-slate-400">Base</dt>
                  <dd className="mt-0.5 text-sm font-medium leading-snug text-slate-200">
                    {BUSINESS.address}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 border-t border-slate-800 pt-5 text-xs leading-relaxed text-slate-400">
              Helpful to include when calling: rough number of lifts, roof or
              conservatory obstructions, and when your builder or roofer starts.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
