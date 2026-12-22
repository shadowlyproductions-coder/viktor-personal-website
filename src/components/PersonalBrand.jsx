import AnimatedSection from "./AnimatedSection.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function PersonalBrand() {
  return (
    <AnimatedSection id="brand">
      <div className="container-shell editorial-grid">
        <SectionHeading eyebrow="Mindset" title="Built Through Discipline">
          My background in strength training and calisthenics has shaped how I work. I value
          consistency, preparation, and controlled execution. Whether handling passengers,
          guests, or operational procedures, the mindset is the same: stay calm, follow the
          process, perform with focus.
        </SectionHeading>
        <blockquote className="discipline-quote">
          <p>What the gym teaches, the workplace proves.</p>
        </blockquote>
      </div>
    </AnimatedSection>
  );
}
