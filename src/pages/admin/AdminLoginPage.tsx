import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FormStatus } from "../../components/FormStatus";
import { api } from "../../lib/api";

export function AdminLoginPage() {
  const navigate = useNavigate(); const [status, setStatus] = useState<{ type: "error"; message: string } | null>(null); const [sending, setSending] = useState(false);
  if (localStorage.getItem("crane-admin-token")) return <Navigate to="/admin" replace />;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setStatus(null); const form = new FormData(event.currentTarget);
    try { const result = await api<{ token: string }>("/auth/login", { method: "POST", body: JSON.stringify(Object.fromEntries(form)) }); localStorage.setItem("crane-admin-token", result.token); navigate("/admin", { replace: true }); }
    catch (error) { setStatus({ type: "error", message: error instanceof Error ? error.message : "Unable to sign in." }); }
    finally { setSending(false); }
  }
  return <main className="admin-login"><form className="form-card" onSubmit={submit}><img src="/images/Logo.webp" alt="Crane Safaris" loading="lazy" /><h1>Website administration</h1><FormStatus status={status} /><label>Username<input name="username" autoComplete="username" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label><button className="primary-button" disabled={sending}>{sending ? "Signing in…" : "Sign in"}</button></form></main>;
}
