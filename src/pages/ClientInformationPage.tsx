import { Minus, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FormStatus } from "../components/FormStatus";
import { SectionTitle } from "../components/SectionTitle";
import { api } from "../lib/api";

type Rifle = { make: string; calibre: string; serialNumber: string; numberOfRounds: string };
type Observer = { name: string; passportNumber: string };
const blankRifle = (): Rifle => ({ make: "", calibre: "", serialNumber: "", numberOfRounds: "" });
const blankObserver = (): Observer => ({ name: "", passportNumber: "" });

export function ClientInformationPage() {
  const [rifles, setRifles] = useState<Rifle[]>([]); const [observers, setObservers] = useState<Observer[]>([]);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null); const [sending, setSending] = useState(false);
  const updateRifle = (index: number, field: keyof Rifle, value: string) => setRifles((items) => items.map((item, i) => i === index ? { ...item, [field]: value } : item));
  const updateObserver = (index: number, field: keyof Observer, value: string) => setObservers((items) => items.map((item, i) => i === index ? { ...item, [field]: value } : item));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setStatus(null); const form = event.currentTarget; const data = new FormData(form); data.set("rifles", JSON.stringify(rifles)); data.set("observers", JSON.stringify(observers));
    try { const result = await api<{ message: string }>("/public/client-information", { method: "POST", body: data }); setStatus({ type: "success", message: result.message }); form.reset(); setRifles([]); setObservers([]); }
    catch (error) { setStatus({ type: "error", message: error instanceof Error ? error.message : "Please try again." }); }
    finally { setSending(false); }
  }
  return <section className="page-panel client-page"><SectionTitle>Client Information Form</SectionTitle><form className="form-card" onSubmit={submit}><FormStatus status={status} />
    <div className="form-section"><h2>Personal details</h2><div className="three-columns"><label>First name<input name="firstName" required /></label><label>Middle name<input name="middleName" /></label><label>Surname<input name="surname" required /></label></div><div className="two-columns"><label>Passport number<input name="passportNumber" required /></label><label>Contact number<input name="contact" required /></label></div><label>Physical address<textarea name="physicalAddress" required rows={3} /></label><label>Email<input name="email" type="email" required /></label></div>
    <div className="form-section repeating"><div className="form-section-heading"><h2>Rifle details</h2><button type="button" onClick={() => setRifles([...rifles, blankRifle()])}><Plus /> Add rifle</button></div>{rifles.length === 0 && <p className="empty-copy">No rifles added.</p>}{rifles.map((rifle, index) => <div className="repeat-row four-columns" key={index}><label>Make<input value={rifle.make} onChange={(e) => updateRifle(index, "make", e.target.value)} /></label><label>Calibre<input value={rifle.calibre} onChange={(e) => updateRifle(index, "calibre", e.target.value)} /></label><label>Serial number<input value={rifle.serialNumber} onChange={(e) => updateRifle(index, "serialNumber", e.target.value)} /></label><label>Rounds<input value={rifle.numberOfRounds} onChange={(e) => updateRifle(index, "numberOfRounds", e.target.value)} /></label><button type="button" className="remove-button" onClick={() => setRifles(rifles.filter((_, i) => i !== index))} aria-label="Remove rifle"><Minus /></button></div>)}</div>
    <div className="form-section"><h2>Medical information</h2><div className="two-columns"><label>Medical insurance company<input name="medicalInsuranceCompany" required /></label><label>Membership number<input name="medicalInsuranceNumber" required /></label></div><label>Medical conditions<textarea name="medicalConditions" rows={3} /></label><label>Allergies<textarea name="allergies" rows={3} /></label></div>
    <div className="form-section repeating"><div className="form-section-heading"><h2>Observers</h2><button type="button" onClick={() => setObservers([...observers, blankObserver()])}><Plus /> Add observer</button></div>{observers.length === 0 && <p className="empty-copy">No observers added.</p>}{observers.map((observer, index) => <div className="repeat-row two-columns" key={index}><label>Observer name<input value={observer.name} onChange={(e) => updateObserver(index, "name", e.target.value)} /></label><label>Passport number<input value={observer.passportNumber} onChange={(e) => updateObserver(index, "passportNumber", e.target.value)} /></label><button type="button" className="remove-button" onClick={() => setObservers(observers.filter((_, i) => i !== index))} aria-label="Remove observer"><Minus /></button></div>)}</div>
    <div className="form-section"><h2>Safari arrangements</h2><label>Special food and beverage requests<textarea name="food" rows={3} /></label><label>Comments<textarea name="comments" rows={3} /></label><div className="two-columns"><label>Taxidermist<input name="taxidermist" /></label><label>Import agent<input name="importAgent" /></label></div><div className="two-columns"><label>Flight itinerary<input name="files" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" /></label><label>Passport back page<input name="files" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" /></label></div></div>
    <button className="primary-button" disabled={sending}>{sending ? "Sending securely…" : "Submit Information"}</button></form></section>;
}
