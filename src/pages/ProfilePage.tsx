import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { api, assetUrl } from "../lib/api";
import type { Profile } from "../lib/types";

export function ProfilePage() {
  const { slug = "mark-jansen" } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    api<Profile>(`/public/profiles/${slug}`).then(setProfile).catch(() => setProfile(null)).finally(() => setLoading(false));
  }, [slug]);
  return <section className="page-panel profile-page">
    {loading ? <p>Loading profile…</p> : profile ? <><SectionTitle>{profile.name}</SectionTitle><div><img src={assetUrl(profile.imageUrl)} alt={profile.name} loading="lazy" /><p>{profile.description}</p></div></> : <p>Profile information is unavailable.</p>}
  </section>;
}
