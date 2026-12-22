export function SectionLabel({ children }) {
  return (
    <span className="section-label">
      <span aria-hidden="true">[</span>{children}<span aria-hidden="true">]</span>
    </span>
  );
}

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </div>
  );
}
