import AnimatedSection from "./AnimatedSection.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function CareerDirection() {
  return (
    <AnimatedSection id="direction" className="direction-section">
      <div className="container-shell editorial-grid">
        <SectionHeading eyebrow="Direction" title="Where I Am Going">
          I'm building toward roles where the work is real: environments that demand reliability,
          clear communication, and the ability to stay composed when things move fast or get
          complicated. Whether that's in security operations, aviation, hospitality, or international
          customer-facing work, the setting matters less to me than the standard. I want to be
          somewhere that takes those things seriously, and where I can grow without being tied to one
          place or one industry forever.
        </SectionHeading>
        <img
          src="/images/glass-courtyard.jpg"
          alt=""
          className="mx-auto h-auto w-full max-w-screen-sm min-[960px]:max-w-none"
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
        />
      </div>
    </AnimatedSection>
  );
}
