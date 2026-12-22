import { skillGroups } from "../data/siteData.js";
import AnimatedSection from "./AnimatedSection.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section-tint">
      <div className="container-shell">
        <SectionHeading eyebrow="Skills" title={<>One foot in security. <span>One in service.</span></>}>
          Discipline from security work, people skills from hospitality. I know how to handle
          pressure and how to deal with people, usually at the same time.
        </SectionHeading>
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, skills }) => (
            <article key={title} className="skill-group">
              <Icon size={24} aria-hidden="true" />
              <h3>{title}</h3>
              <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
