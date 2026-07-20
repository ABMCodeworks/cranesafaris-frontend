import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FormStatus } from "../components/FormStatus";
import { SectionTitle } from "../components/SectionTitle";
import { api } from "../lib/api";

export function ContactPage() {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setStatus(null);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try { const result = await api<{ message: string }>("/public/contact", { method: "POST", body: JSON.stringify(data) }); setStatus({ type: "success", message: result.message }); form.reset(); }
    catch (error) { setStatus({ type: "error", message: error instanceof Error ? error.message : "Please try again." }); }
    finally { setSending(false); }
  }
  return <section className="page-panel contact-page"><SectionTitle>Contact Us</SectionTitle><div className="contact-grid">
    <form className="form-card" onSubmit={submit}><FormStatus status={status} /><label>Name<input name="name" autoComplete="name" required placeholder="Enter your name" /></label><label>Email<input name="email" type="email" autoComplete="email" required placeholder="Enter your email" /></label><label>Message<textarea name="message" required rows={6} placeholder="How can we help?" /></label><button className="primary-button" disabled={sending}>{sending ? "Sending…" : "Send Message"}</button></form>
    <aside className="contact-details"><h2>Alternative contact methods</h2><p><Mail /><span><strong>Email</strong><a href="mailto:info@cranesafaris.co.zw">info@cranesafaris.co.zw</a></span></p><p><Phone /><span><strong>Phone</strong>+263 773 098 829<br />011 263 773 098 829 (USA)</span></p><p><MapPin /><span><strong>Postal address</strong>P.O. Box MP 852,<br />Mount Pleasant, Harare,<br />Zimbabwe</span></p><div className="socials"><a href="https://www.facebook.com/safariscrane/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a><a href="https://www.instagram.com/crane_safaris/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a></div></aside>
  </div></section>;
}
