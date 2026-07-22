import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { api, assetUrl } from "../lib/api";
import type { Profile } from "../lib/types";

const fallback: Profile = { id: "mark", slug: "mark-jansen", name: "Mark Jansen", imageUrl: "/images/profiles/Mark%20Jansen%20Profile.webp", description: "Mark is a born and bred Zimbabwean. He was born into a hunting family and knew from an early age that he wanted to make a life from hunting. After finishing his education he was accepted as a learner hunter with Zambezi Hunters under Johnny Hulme. He later worked with Zimbabwe National Parks and Wildlife in the Problem Animal Control programme, gaining extensive experience with dangerous game. Mark has a natural presence in the bush, a deep understanding of animal behaviour, and a goal of ensuring every client experiences Zimbabwe as he does." };

export function ProfilePage() {
  const { slug = "mark-jansen" } = useParams(); const [profile, setProfile] = useState(fallback);
  useEffect(() => { api<Profile>(`/public/profiles/${slug}`).then(setProfile).catch(() => setProfile(fallback)); }, [slug]);
  return <section className="page-panel profile-page"><SectionTitle>{profile.name}</SectionTitle><div><img src={assetUrl(profile.imageUrl)} alt={profile.name} loading="lazy" /><p>{profile.description}</p></div></section>;
}
