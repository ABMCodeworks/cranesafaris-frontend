export function SectionTitle({ children, eyebrow = "Crane Safaris" }: { children: string; eyebrow?: string }) {
  return <div className="section-title"><p>{eyebrow}</p><h1>{children}</h1><span aria-hidden="true" /></div>;
}
