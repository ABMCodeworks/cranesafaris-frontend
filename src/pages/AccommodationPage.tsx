import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SectionTitle } from "../components/SectionTitle";

const campImages = [
  ["Dinner.webp", "Dinner prepared at the lodge"],
  ["Seating_area.webp", "Outdoor seating area"],
  ["Chalet.webp", "Ingwe Lodge chalet"],
  ["Chalet_2.webp", "Chalet surrounded by the conservancy"],
  ["Chalet_3.webp", "Private lodge chalet"],
  ["Seating.webp", "Lodge seating area"],
  ["Camp_3.webp", "Ingwe Lodge camp"],
  ["Bar.webp", "The lodge bar"],
  ["Pool_2.webp", "The lodge pool"],
  ["Pool_4.webp", "Poolside view at Ingwe Lodge"],
  ["Bathroom.webp", "Villa bathroom"],
  ["Bedroom.webp", "Guest bedroom at Ingwe Lodge"],
  ["Varander.webp", "Private veranda"],
  ["Bedroom_2.webp", "Guest suite at Ingwe Lodge"],
  ["Room.webp", "Guest room interior"],
  ["Pool.webp", "Ingwe Lodge pool deck"],
  ["Pool_3.webp", "Ingwe Lodge pool and surrounding bush"],
];

const villas = [
  {
    name: "Suni Villa",
    image: "Suni_Villa.webp",
    description: "Overlooking the Mokore River, Suni Villa combines privacy, generous living space and a relaxed African safari atmosphere. Floor-to-ceiling windows open the view across Sango Wildlife Conservancy, while the bathroom leads onto a private wooden deck with an outdoor shower.",
    features: ["Sleeps 2 guests", "Fireplace", "Panoramic view", "Mini bar", "Mosquito nets and repellent", "Ensuite bathroom with bath and shower"],
    tour: "LfpmrPxnafg",
  },
  {
    name: "Chinga Villa",
    image: "Chinga_Villa.webp",
    description: "Named for the natural pans surrounded by yellow fever trees, Chinga Villa is designed for unhurried comfort. A large private terrace looks onto the conservancy, and an adjoining double room with a separate entrance makes it well suited to families or groups.",
    features: ["Sleeps up to 4 guests", "Panoramic views", "Mini bar", "Mosquito nets and repellent", "Fireplace", "Ensuite bathroom with bath and shower"],
    tour: "gfo1Z-CDEns",
  },
  {
    name: "Syringa Villa",
    image: "Syringa_Villa.webp",
    description: "Syringa Villa offers a bright, spacious retreat with considered safari furnishings and complete privacy. Its terrace creates a quiet place to rest between days in the bush while taking in the surrounding wildlife and landscape.",
    features: ["Sleeps up to 4 guests", "Panoramic view", "Mini bar", "Mosquito nets and repellent", "Fireplace", "Ensuite bathroom with bath and shower"],
    tour: "kczYorEQlRo",
  },
  {
    name: "Baobab Villa",
    image: "Baobab_Villa.webp",
    description: "Built around a giant baobab tree and granite rocks, Baobab Villa embraces its natural setting. The light-filled room opens onto a long private deck and outdoor shower, while an upper level provides additional space for adults or children.",
    features: ["Sleeps 2–4 guests", "Fireplace", "Panoramic views", "Mini bar", "Mosquito nets and repellent", "Outdoor shower", "Ensuite bathroom with bath and shower"],
    tour: "cSt9Dhh215A",
  },
];

function VillaTour({ id, name }: { id: string; name: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", closeOnEscape); };
  }, [open]);

  return <>
    <button className="villa-tour-button" type="button" onClick={() => setOpen(true)}>View virtual room tour</button>
    {open && createPortal(<div className="tour-modal" role="dialog" aria-modal="true" aria-label={`${name} virtual room tour`} onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="tour-dialog">
        <button className="tour-close" type="button" onClick={() => setOpen(false)} aria-label="Close virtual room tour" autoFocus><X /></button>
        <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${name} virtual room tour`} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
      </div>
    </div>, document.body)}
  </>;
}

export function AccommodationPage() {
  return <section className="page-panel accommodation-page">
    <SectionTitle eyebrow="Stay in the conservancy">Accommodation</SectionTitle>
    <figure className="lodge-hero">
      <img src="/images/accommodation/Ingwe_Lodge.webp" alt="Ingwe Lodge in Sango Wildlife Conservancy" loading="lazy" />
      <figcaption><span>Ingwe Lodge</span><p>Comfort, privacy and Zimbabwean hospitality in the heart of the bush.</p></figcaption>
    </figure>

    <div className="camp-gallery" aria-label="Ingwe Lodge gallery">
      {campImages.map(([image, alt]) => <img key={image} src={`/images/accommodation/${image}`} alt={alt} loading="lazy" />)}
    </div>

    <div className="villas-heading"><span>Sango Villas</span><h2>Rest well. Wake&nbsp;up&nbsp;wild.</h2><p>Each villa has its own character, generous space and an uninterrupted connection to the conservancy.</p></div>
    <div className="villa-list">
      {villas.map((villa, index) => <article className="villa-card" key={villa.name}>
        <img src={`/images/accommodation/${villa.image}`} alt={villa.name} loading="lazy" />
        <div>
          <span>Villa {String(index + 1).padStart(2, "0")}</span>
          <h2>{villa.name}</h2>
          <p>{villa.description}</p>
          <ul>{villa.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <VillaTour id={villa.tour} name={villa.name} />
        </div>
      </article>)}
    </div>
  </section>;
}
