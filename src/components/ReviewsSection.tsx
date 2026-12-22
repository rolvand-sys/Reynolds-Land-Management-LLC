import { ExternalLink, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/UJnibCVEKYM6wNc68';

export function ReviewsSection() {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const biz = cms.business;
  const reviews = cms.reviews;

  if (!reviews || reviews.length === 0) {
    return null;
  }

  const reviewCount = biz.googleReviewCount || reviews.length;
  const rating = biz.googleRating || 5.0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F2F6FB] py-16 sm:py-22 border-b border-[#9BC0E8]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[var(--cv-accent)]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display text-4xl sm:text-6xl tracking-wide text-white leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F2F6FB]/80 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--cv-dark-card)] border border-[#9BC0E8]/40 rounded-xl px-5 py-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl text-white leading-none tabular-nums">
                  {rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5 text-[var(--cv-accent)]" aria-label={`${rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-mono text-[#F2F6FB]/75">
                {language === 'es'
                  ? `${reviewCount} reseñas verificadas en Google`
                  : `${reviewCount} verified Google reviews`}
              </p>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#FFFFFF] px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>{language === 'es' ? 'Ver en Google' : 'View on Google'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((review) => {
            const text = language === 'es' ? review.textEs : review.textEn;
            const date = language === 'es' ? review.dateEs : review.dateEn;
            const safeRating = Math.min(5, Math.max(1, Math.round(review.rating || 5)));

            return (
              <article
                key={review.id}
                className="bg-[var(--cv-dark-card)]/95 border border-[#9BC0E8]/35 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                      aria-label={`${safeRating} out of 5 stars`}
                    >
                      {Array.from({ length: safeRating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#9BC0E8]/65 shrink-0" aria-hidden="true" />
                  </div>

                  <p className="text-sm text-[#F2F6FB]/92 leading-relaxed">
                    “{text}”
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/10">
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-white truncate">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#F2F6FB]/65 truncate">
                        {review.location}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-[var(--cv-accent)]/90 shrink-0">
                      {date}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#F2F6FB]/75 text-center">
          {sec.leaveReviewNote[language]}
        </p>
      </div>
    </section>
  );
}
