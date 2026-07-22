import { ArrowDown, ArrowUp, Check, ImagePlus, LogOut, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FormStatus } from "../../components/FormStatus";
import { api, assetUrl } from "../../lib/api";
import type { GalleryImage, Review, SiteContent, TeamMember } from "../../lib/types";

type Tab = "content" | "team" | "gallery" | "reviews";
type Status = { type: "success" | "error"; message: string } | null;

export function AdminDashboardPage() {
  const navigate = useNavigate(); const token = localStorage.getItem("crane-admin-token");
  const [tab, setTab] = useState<Tab>("content"); const [content, setContent] = useState<SiteContent | null>(null); const [team, setTeam] = useState<TeamMember[]>([]); const [gallery, setGallery] = useState<GalleryImage[]>([]); const [reviews, setReviews] = useState<Review[]>([]); const [status, setStatus] = useState<Status>(null); const [loading, setLoading] = useState(true); const [editing, setEditing] = useState<TeamMember | null | "new">(null); const [orderingTeam, setOrderingTeam] = useState(false);
  const load = useCallback(async () => {
    try {
      await api("/auth/me");
      const [contentData, teamData, galleryData, reviewData] = await Promise.all([api<SiteContent>("/admin/content"), api<TeamMember[]>("/admin/team"), api<GalleryImage[]>("/admin/gallery"), api<{ items: Review[] }>("/admin/reviews?pageSize=100")]);
      setContent(contentData); setTeam(teamData); setGallery(galleryData); setReviews(reviewData.items);
    } catch { localStorage.removeItem("crane-admin-token"); navigate("/admin/login", { replace: true }); }
    finally { setLoading(false); }
  }, [navigate]);
  useEffect(() => { void load(); }, [load]);
  if (!token) return <Navigate to="/admin/login" replace />;
  const notify = (type: "success" | "error", message: string) => { setStatus({ type, message }); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const logout = () => { localStorage.removeItem("crane-admin-token"); navigate("/admin/login"); };

  async function saveContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget));
    try { setContent(await api<SiteContent>("/admin/content", { method: "PUT", body: JSON.stringify(data) })); notify("success", "Homepage content saved."); } catch (error) { notify("error", error instanceof Error ? error.message : "Save failed."); }
  }
  async function saveTeam(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget); const current = editing === "new" ? null : editing;
    try { await api(`/admin/team${current ? `/${current.id}` : ""}`, { method: current ? "PUT" : "POST", body: data }); await load(); setEditing(null); notify("success", `Team member ${current ? "updated" : "added"}.`); } catch (error) { notify("error", error instanceof Error ? error.message : "Save failed."); }
  }
  async function deleteTeam(id: string) { if (!window.confirm("Delete this team member?")) return; try { await api(`/admin/team/${id}`, { method: "DELETE" }); setTeam(team.filter((item) => item.id !== id)); notify("success", "Team member deleted."); } catch (error) { notify("error", error instanceof Error ? error.message : "Delete failed."); } }
  async function moveTeam(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (orderingTeam || target < 0 || target >= team.length) return;
    const previous = team;
    const reordered = [...team];
    [reordered[index], reordered[target]] = [reordered[target]!, reordered[index]!];
    setTeam(reordered); setOrderingTeam(true);
    try { setTeam(await api<TeamMember[]>("/admin/team/order", { method: "PATCH", body: JSON.stringify({ ids: reordered.map((member) => member.id) }) })); setStatus({ type: "success", message: "Team order updated." }); }
    catch (error) { setTeam(previous); notify("error", error instanceof Error ? error.message : "Could not update the team order."); }
    finally { setOrderingTeam(false); }
  }
  async function uploadGallery(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const data = new FormData(event.currentTarget); try { setGallery(await api<GalleryImage[]>("/admin/gallery", { method: "POST", body: data })); event.currentTarget.reset(); notify("success", "Gallery images uploaded."); } catch (error) { notify("error", error instanceof Error ? error.message : "Upload failed."); } }
  async function deleteGallery(id: string) { if (!window.confirm("Delete this gallery image?")) return; try { await api(`/admin/gallery/${id}`, { method: "DELETE" }); setGallery(gallery.filter((item) => item.id !== id)); notify("success", "Gallery image deleted."); } catch (error) { notify("error", error instanceof Error ? error.message : "Delete failed."); } }
  async function moderateReview(review: Review, approved: boolean) { try { const updated = await api<Review>(`/admin/reviews/${review.id}`, { method: "PATCH", body: JSON.stringify({ approved }) }); setReviews(reviews.map((item) => item.id === updated.id ? updated : item)); } catch (error) { notify("error", error instanceof Error ? error.message : "Update failed."); } }
  async function deleteReview(id: string) { if (!window.confirm("Delete this review permanently?")) return; try { await api(`/admin/reviews/${id}`, { method: "DELETE" }); setReviews(reviews.filter((item) => item.id !== id)); } catch (error) { notify("error", error instanceof Error ? error.message : "Delete failed."); } }

  return <main className="admin-shell"><aside><img src="/images/Logo.webp" alt="Crane Safaris" loading="lazy" /><nav>{(["content", "team", "gallery", "reviews"] as Tab[]).map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => { setTab(item); setStatus(null); }}>{item}</button>)}</nav><button className="logout" onClick={logout}><LogOut /> Log out</button></aside><section className="admin-main"><header><div><span>Crane Safaris</span><h1>{tab[0].toUpperCase() + tab.slice(1)}</h1></div><a href="/" target="_blank">View website</a></header><FormStatus status={status} />
    {loading ? <p>Loading administration…</p> : <>
      {tab === "content" && content && <form className="admin-card" onSubmit={saveContent}><h2>Homepage copy</h2><label>Hero statement<textarea name="heroStatement" defaultValue={content.heroStatement} rows={4} required /></label><label>About statement<textarea name="about" defaultValue={content.about} rows={10} required /></label><button className="primary-button"><Save /> Save changes</button></form>}
      {tab === "team" && <div><div className="admin-actions"><button className="primary-button" onClick={() => setEditing("new")}><Plus /> Add team member</button></div>{editing && <form className="admin-card team-editor" onSubmit={saveTeam}><div className="card-heading"><h2>{editing === "new" ? "New team member" : `Edit ${editing.name}`}</h2><button type="button" onClick={() => setEditing(null)}><X /></button></div><div className="two-columns"><label>Name<input name="name" defaultValue={editing === "new" ? "" : editing.name} required /></label><label>Position<input name="position" defaultValue={editing === "new" ? "" : editing.position} required /></label></div><label>Description<textarea name="description" defaultValue={editing === "new" ? "" : editing.description} rows={6} required /></label><label>Profile image<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={editing === "new"} /></label><button className="primary-button"><Save /> Save member</button></form>}<div className="admin-team-grid">{team.map((member, index) => <article className="team-card admin-team-card" key={member.id}><div className="team-photo"><img src={assetUrl(member.imageUrl)} alt={member.name} loading="lazy" /></div><div className="team-profile"><span>{member.position}</span><h2>{member.name}</h2><p>{member.description}</p><div className="admin-team-card-actions"><div className="row-actions"><button type="button" disabled={orderingTeam || index === 0} onClick={() => void moveTeam(index, -1)} aria-label={`Move ${member.name} up`}><ArrowUp /> Up</button><button type="button" disabled={orderingTeam || index === team.length - 1} onClick={() => void moveTeam(index, 1)} aria-label={`Move ${member.name} down`}><ArrowDown /> Down</button></div><div className="row-actions"><button type="button" onClick={() => setEditing(member)}><Pencil /> Edit</button><button type="button" className="danger" onClick={() => void deleteTeam(member.id)}><Trash2 /> Delete</button></div></div></div></article>)}</div></div>}
      {tab === "gallery" && <div><form className="admin-card gallery-uploader" onSubmit={uploadGallery}><ImagePlus /><div><h2>Add gallery images</h2><p>JPEG, PNG, GIF or WebP, up to 10 MB each. Uploads are saved as WebP.</p><input name="images" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple required /></div><button className="primary-button">Upload</button></form><div className="admin-gallery-grid">{gallery.map((image) => <article key={image.id}><img src={assetUrl(image.imageUrl)} alt={image.alt} loading="lazy" /><button onClick={() => void deleteGallery(image.id)} aria-label={`Delete ${image.alt}`}><Trash2 /></button></article>)}</div></div>}
      {tab === "reviews" && <div className="review-table admin-card"><table><thead><tr><th>Name</th><th>Comment</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead><tbody>{reviews.map((review) => <tr key={review.id}><td>{review.name}</td><td>{review.comment}</td><td>{"★".repeat(review.stars)}</td><td><span className={review.approved ? "status approved" : "status pending"}>{review.approved ? "Approved" : "Pending"}</span></td><td><div className="row-actions">{review.approved ? <button onClick={() => void moderateReview(review, false)}><X /> Unapprove</button> : <button onClick={() => void moderateReview(review, true)}><Check /> Approve</button>}<button className="danger" onClick={() => void deleteReview(review.id)}><Trash2 /></button></div></td></tr>)}</tbody></table></div>}
    </>}</section></main>;
}
