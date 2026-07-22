import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { assetUrl } from "../lib/api";
import { useSite } from "../context/SiteContext";
import { SectionTitle } from "../components/SectionTitle";

export function HomePage() {
  const { data } = useSite();
  return <>
    <section id="home" className="hero">
      <div className="hero-caption">
        <span className="eyebrow"><MapPin size={17} /> Save Valley Conservancy, Zimbabwe</span>
        <h1>{data.content?.heroStatement}</h1>
        <p>Private, considered journeys shaped by Zimbabwean knowledge and a deep respect for the wild.</p>
      </div>
    </section>
    <section id="about" className="panel-section about-section">
      <div className="about-visual"><img src="/images/gallery/Baobab.webp" alt="Baobab tree in the Zimbabwean bush" loading="lazy" /><div><strong>Zimbabwe</strong><span>Our home. Your wild story.</span></div></div>
      <div className="about-copy"><SectionTitle eyebrow="Our story">Rooted in the wild</SectionTitle><p>{data.content?.about}</p><Link className="text-link dark" to="/travel-information">Explore Zimbabwe <ArrowRight /></Link></div>
    </section>
    <section id="team" className="panel-section team-section">
      <div className="team-heading"><SectionTitle eyebrow="Meet your hosts">The people behind the journey</SectionTitle><p>Local expertise, genuine hospitality and a lifetime spent understanding Zimbabwe's wild places.</p></div>
      <div className="team-grid">{data.team.map((member) => <article className="team-card" key={member.id}>
        <div className="team-photo"><img src={assetUrl(member.imageUrl)} alt={member.name} loading="lazy" /></div>
        <div className="team-profile"><span>{member.position}</span><h2>{member.name}</h2><p>{member.description}</p></div>
      </article>)}</div>
      <div className="section-cta"><p>Ready to begin your Zimbabwe story?</p><Link className="button button-dark" to="/contact">Start a conversation <ArrowRight /></Link></div>
    </section>
  </>;
}
