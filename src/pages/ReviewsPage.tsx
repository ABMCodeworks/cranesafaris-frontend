import { ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { api } from "../lib/api";
import type { Review } from "../lib/types";

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Review[]>("/public/reviews").then(setReviews).catch(() => setReviews([])).finally(() => setLoading(false));
  }, []);

  return <section className="page-panel reviews-page">
    <SectionTitle eyebrow="From our guests">Reviews</SectionTitle>
    {loading ? <p className="reviews-message">Loading guest stories…</p> : reviews.length ? <div className="reviews-grid">
      {reviews.map((review) => <article className="public-review-card" key={review.id}>
        <Quote aria-hidden="true" />
        <div className="review-stars" aria-label={`${review.stars} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <Star key={star} fill={star <= review.stars ? "currentColor" : "none"} />)}</div>
        <blockquote>{review.comment}</blockquote>
        <p>{review.name}</p>
      </article>)}
    </div> : <p className="reviews-message">Guest stories will appear here once they have been approved.</p>}
    <div className="reviews-cta"><div><span>Travelled with us?</span><h2>Share your Crane Safaris experience.</h2></div><Link className="button button-dark" to="/review">Leave a review <ArrowRight /></Link></div>
  </section>;
}
