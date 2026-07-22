import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionTitle } from "../components/SectionTitle";
import { useSite } from "../context/SiteContext";
import { assetUrl } from "../lib/api";

export function GalleryPage() {
  const { data, loading } = useSite();
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (selected === null) return;
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((selected + 1) % data.gallery.length);
      if (event.key === "ArrowLeft") setSelected((selected - 1 + data.gallery.length) % data.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, data.gallery.length]);

  return <section className="page-panel gallery-page"><SectionTitle>Gallery</SectionTitle>
    {loading ? <p className="reviews-message">Loading gallery…</p> : data.gallery.length ? <div className="gallery-grid">{data.gallery.map((image, index) => <button key={image.id} onClick={() => setSelected(index)} aria-label={`Open ${image.alt || "gallery image"}`}><img loading="lazy" src={assetUrl(image.imageUrl)} alt={image.alt} /></button>)}</div> : <p className="reviews-message">No gallery images are available.</p>}
    {selected !== null && data.gallery[selected] && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setSelected(null)}>
      <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close"><X /></button>
      <button className="lightbox-prev" onClick={(event) => { event.stopPropagation(); setSelected((selected - 1 + data.gallery.length) % data.gallery.length); }} aria-label="Previous image"><ChevronLeft /></button>
      <img onClick={(event) => event.stopPropagation()} src={assetUrl(data.gallery[selected].imageUrl)} alt={data.gallery[selected].alt} loading="lazy" />
      <button className="lightbox-next" onClick={(event) => { event.stopPropagation(); setSelected((selected + 1) % data.gallery.length); }} aria-label="Next image"><ChevronRight /></button>
    </div>}
  </section>;
}
