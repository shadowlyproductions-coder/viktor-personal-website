import { personalInfo } from "../data/siteData.js";
import AnimatedSection from "./AnimatedSection.jsx";
import { SectionLabel } from "./SectionHeading.jsx";

export default function About() {
  return (
    <AnimatedSection id="about">
      <div className="container-shell label-grid">
        <h2><SectionLabel>About me</SectionLabel></h2>
        <div>
          <p className="intro-statement">
            Aviation security professional and <span>independent game developer</span> with
            a background in hospitality and a strong interest in artificial intelligence,
            IT and digital innovation.
          </p>
          <p className="section-description">
            Experienced with Unity, Blender and AI-assisted workflows, with a proactive
            approach to problem-solving and continuous professional development.
          </p>
          <dl className="language-list">
            {personalInfo.languages.map(({ name, level }) => (
              <div key={name}><dt>{name}</dt><dd>{level}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </AnimatedSection>
  );
}
