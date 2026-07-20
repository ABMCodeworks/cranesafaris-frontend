import { Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FormStatus } from "../components/FormStatus";
import { SectionTitle } from "../components/SectionTitle";
import { api } from "../lib/api";

export function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rating) return setStatus({ type: "error", message: "Please select a star rating." });
    const form = event.currentTarget; const formData = new FormData(form);
    setSending(true); setStatus(null);
    try { const result = await api<{ message: string }>("/public/reviews", { method: "POST", body: JSON.stringify({ name: formData.get("name"), comment: formData.get("comment"), stars: rating }) }); setStatus({ type: "success", message: result.message }); form.reset(); setRating(0); }
    catch (error) { setStatus({ type: "error", message: error instanceof Error ? error.message : "Please try again." }); }
    finally { setSending(false); }
  }
  return <section className="page-panel narrow-page"><SectionTitle>Review</SectionTitle><form className="form-card" onSubmit={submit}><FormStatus status={status} /><label>Name and surname<input name="name" required placeholder="First name and surname" /></label><label>Comment<textarea name="comment" rows={6} required /></label><fieldset className="rating"><legend>Rating</legend>{[1, 2, 3, 4, 5].map((star) => <button type="button" key={star} onClick={() => setRating(star)} aria-label={`${star} star${star > 1 ? "s" : ""}`} aria-pressed={rating === star}><Star fill={star <= rating ? "currentColor" : "none"} /></button>)}</fieldset><button className="primary-button" disabled={sending}>{sending ? "Submitting…" : "Submit Review"}</button></form></section>;
}
