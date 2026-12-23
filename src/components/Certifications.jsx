import { certifications } from "../data/siteData.js";
import AnimatedSection from "./AnimatedSection.jsx";
import { SectionLabel } from "./SectionHeading.jsx";

export default function Certifications() {
  return (
    <AnimatedSection id="certifications" className="section-tint">
      <div className="container-shell label-grid">
        <h2><SectionLabel>Certifications</SectionLabel></h2>
        <div className="credentials">
          {certifications.map(({ name, issuer, issued, icon: Icon, details, verification }) => (
            <article key={name} className="credential">
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{name}</h3>
                <p>{issuer}</p>
                <p>Issued {issued}</p>
                {details && (
                  <dl>
                    {details.map(({ label, value }) => (
                      <div className="credential-detail" key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {verification && (
                  <a
                    className="credential-link"
                    href={verification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${verification.label}: ${name} (opens in a new tab)`}
                  >
                    {verification.label}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
