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
            I have a background in aviation security and hospitality &mdash; roles that
            demand <span>composure, sharp communication, and consistent professionalism.</span>
          </p>
          <p className="section-description">
            I work well under pressure and hold myself to a high standard in everything I do.
            {" "}I pick up new tools quickly and enjoy experimenting with AI to automate everyday tasks.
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
