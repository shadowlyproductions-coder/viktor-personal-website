import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { gmailComposeHref, personalInfo } from "../data/siteData.js";

export default function Hero() {
  const [first, last] = personalInfo.name.split(" ");

  return (
    <section className="hero" id="home" aria-labelledby="name">
      <img
        className="hero-image"
        src="/images/runway.jpg"
        alt=""
        width={1672}
        height={941}
      />
      <div className="container-shell hero-inner">
        <motion.div
          initial={{ y: 14, opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-location flex items-center gap-2">
            <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
            {personalInfo.location}
          </p>
          <h1 id="name">{first} <span>{last}</span></h1>
        </motion.div>
        <div className="hero-bottom">
          <p className="hero-subtitle">
            Aviation Security &amp; Hospitality<br />Professional &mdash; Customer Focused
          </p>
          <div className="hero-actions flex flex-wrap items-center gap-3">
            <a className="action action-primary" href="#experience">
              View Experience <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="action action-secondary" href={gmailComposeHref}>
              Contact Me <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
