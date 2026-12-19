import { Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/siteData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Prominent 5.0 / 5.0 on Yell Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-1.5" aria-label="Rated 5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-5 w-5 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-sm font-semibold text-slate-700 tabular-nums">
                {BUSINESS.ratingScore} / 5.0 Average
              </span>
            </div>

            <h2
              id="reviews-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl tabular-nums"
              style={{ textWrap: 'balance' }}
            >
              5.0 / 5.0 on Yell (16 Verified Reviews)
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Consistent local feedback from homeowners and trades across Coulsdon,
              Chipstead, and Surrey for fast turnaround, tidy sites, and honest pricing.
            </p>
          </div>

          <div className="text-sm font-medium text-slate-700">
            Trusted local team led by Billy
            <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
            Domestic &amp; Trade
          </div>
        </div>

        {/* 3 Clean Testimonial Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
            >
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-700">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-slate-100 pt-4">
                <div className="font-display text-sm font-bold text-slate-900">
                  {review.reviewer}
                  <span className="mx-1.5 font-normal text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-sans font-medium text-slate-600">
                    {review.location}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {review.workType} · Verified Yell Feedback
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
