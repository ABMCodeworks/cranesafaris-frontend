import { ArrowDown, MapPin } from "lucide-react";
import { assetUrl } from "../lib/api";
import { useSite } from "../context/SiteContext";
import { SectionTitle } from "../components/SectionTitle";

export function HomePage() {
  const { data } = useSite();
  return <>
    <section id="home" className="hero">
      <div className="hero-shade" />
      <div className="hero-caption"><span><MapPin size={17} /> Save Valley Conservancy, Zimbabwe</span><h1>{data.content?.heroStatement}</h1><a href="#about">Discover Crane Safaris <ArrowDown size={18} /></a></div>
    </section>
    <section id="about" className="panel-section about-section">
      <SectionTitle>About</SectionTitle>
      <p>{data.content?.about}</p>
    </section>
    <section id="team" className="panel-section team-section">
      <SectionTitle>The Team</SectionTitle>
      <div className="team-grid">{data.team.map((member) => <article className="team-card" key={member.id}>
        <img src={assetUrl(member.imageUrl)} alt={member.name} />
        <div><h2>{member.name}</h2><h3>{member.position}</h3><p>{member.description}</p></div>
      </article>)}</div>
    </section>
  </>;
}
