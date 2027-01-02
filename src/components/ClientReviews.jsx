import { useState } from 'react'
import { CLIENT_REVIEWS, REVIEW_DIVISIONS } from '../data/clientReviews'

export default function ClientReviews({ reviews = CLIENT_REVIEWS }) {
  const [activeDivision, setActiveDivision] = useState('All')

  const filteredReviews =
    activeDivision === 'All'
      ? reviews
      : reviews.filter((review) => review.division === activeDivision)

  const countByDivision = (divisionId) => {
    if (divisionId === 'All') return reviews.length
    return reviews.filter((review) => review.division === divisionId).length
  }

  return (
    <section
      id="reviews"
      className="reviews-section"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-header">
          <div className="reviews-heading-group">
            <p className="section-kicker">Client Stories</p>
            <h2 id="reviews-heading" className="section-title">
              Client Reviews
            </h2>
            <p className="reviews-lead">
              Kesan singkat dari klien yang mempercayakan momen dan karya visualnya
              bersama SEKALA VISION.
            </p>
          </div>

          <div
            className="division-filters reviews-filters"
            role="tablist"
            aria-label="Filter ulasan klien berdasarkan divisi"
          >
            {REVIEW_DIVISIONS.map((division) => {
              const isActive = activeDivision === division.id
              const count = countByDivision(division.id)

              return (
                <button
                  key={division.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveDivision(division.id)}
                >
                  <span>{division.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {filteredReviews.length > 0 ? (
          <div className="reviews-grid" role="list">
            {filteredReviews.map((review, index) => (
              <article key={review.id} className="review-card" role="listitem">
                <div className="review-card-top">
                  <span className="review-division-tag">{review.division}</span>

                  <div className="review-card-meta-right">
                    {typeof review.rating === 'number' && (
                      <span
                        className="review-rating"
                        aria-label={`Rating ${review.rating} dari 5`}
                      >
                        <span className="review-rating-star" aria-hidden="true">
                          &#9733;
                        </span>
                        <span>{review.rating.toFixed(1)}</span>
                      </span>
                    )}
                    <span className="review-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <blockquote className="review-quote">
                  <span className="review-quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  <p>{review.quote}</p>
                </blockquote>

                <footer className="review-author">
                  <p className="review-client-name">{review.clientName}</p>
                  {(review.projectLabel || review.role) && (
                    <p className="review-project-meta">
                      {[review.projectLabel, review.role].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="reviews-empty">
            <p className="reviews-empty-title">
              Belum ada ulasan untuk divisi {activeDivision}
            </p>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setActiveDivision('All')}
            >
              Lihat Semua Ulasan
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
