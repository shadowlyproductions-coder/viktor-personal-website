import { Minus, Plus } from "lucide-react";
import { experience } from "../data/siteData.js";
import AnimatedSection from "./AnimatedSection.jsx";
import { SectionLabel } from "./SectionHeading.jsx";

export default function Experience() {
  return (
    <AnimatedSection id="experience">
      <div className="container-shell">
        <div className="label-grid">
          <SectionLabel>Experience</SectionLabel>
          <h2>Work across <span>three countries.</span></h2>
        </div>
        <img
          className="terminal-image"
          src="/images/airport-terminal.jpg"
          alt=""
          width={1752}
          height={897}
          loading="lazy"
        />
        {experience.map(({ company, role, dates, description, location }, index) => (
          <details className="role" key={company} open={index === 0 || undefined}>
            <summary>
              <span className="role-dates">{dates}</span>
              <span className="role-company">{company}</span>
              <span className="role-title">{role}</span>
              <span className="role-icon" aria-hidden="true">
                <Plus size={22} />
                <Minus size={22} />
              </span>
            </summary>
            <div className="role-info">
              {location && <p className="role-location">{location}</p>}
              <p>{description}</p>
            </div>
          </details>
        ))}
      </div>
    </AnimatedSection>
  );
}
