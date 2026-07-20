export function SectionTitle({ children }: { children: string }) {
  return <div className="section-title"><h1>{children}</h1><span aria-hidden="true" /></div>;
}
