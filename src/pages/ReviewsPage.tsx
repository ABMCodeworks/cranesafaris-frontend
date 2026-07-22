import { ArrowRight, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { api } from "../lib/api";
import type { Review } from "../lib/types";

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    api<Review[]>("/public/reviews").then(setReviews).catch(() => setReviews([])).finally(() => setLoading(false));
  }, []);

  const pageCount = Math.ceil(reviews.length / 2);
  const visibleReviews = reviews.slice(page * 2, page * 2 + 2);

  return <section className="page-panel reviews-page">
    <SectionTitle eyebrow="From our guests">Reviews</SectionTitle>
    {loading ? <p className="reviews-message">Loading guest stories…</p> : reviews.length ? <div className="reviews-grid">
      {visibleReviews.map((review) => <article className="public-review-card" key={review.id}>
        <Quote aria-hidden="true" />
        <div className="review-stars" aria-label={`${review.stars} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <Star key={star} fill={star <= review.stars ? "currentColor" : "none"} />)}</div>
        <blockquote>{review.comment}</blockquote>
        <p>{review.name}</p>
      </article>)}
    </div> : <p className="reviews-message">Guest stories will appear here once they have been approved.</p>}
    {pageCount > 1 && <nav className="reviews-pagination" aria-label="Review pages">
      <button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0} aria-label="Previous reviews"><ChevronLeft /></button>
      <span aria-live="polite">{page + 1} / {pageCount}</span>
      <button type="button" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page === pageCount - 1} aria-label="Next reviews"><ChevronRight /></button>
    </nav>}
    <div className="reviews-cta"><div><span>Travelled with us?</span><h2>Share your Crane Safaris experience.</h2></div><Link className="button button-dark" to="/review">Leave a review <ArrowRight /></Link></div>
  </section>;
}
