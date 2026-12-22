import { ArrowUp, ArrowUpRight, Copy, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { contactEmailHref, personalInfo } from "../data/siteData.js";
import AnimatedSection from "./AnimatedSection.jsx";
import { SectionLabel } from "./SectionHeading.jsx";

function CopyEmail() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the address to copy it");
    }
  }

  return (
    <div className="relative">
      <button type="button" className="copy-button" onClick={copyAddress} title="Copy email address" aria-label="Copy email address">
        {message === "Email copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="copy-message" role="status">{message}</span>
    </div>
  );
}

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="section-tint">
      <div className="container-shell label-grid">
        <SectionLabel>Contact</SectionLabel>
        <div>
          <h2>Let's <span>connect.</span></h2>
          <p className="section-description">
            Open to roles in security, hospitality, customer support, and operations. If the work
            demands focus and professionalism, I'm interested.
          </p>
          <address className="contact-list">
            <div className="flex items-center justify-between gap-2">
              <a href={contactEmailHref}>
                {personalInfo.email} <ArrowUpRight size={20} aria-hidden="true" />
              </a>
              <CopyEmail />
            </div>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}>
              {personalInfo.phone} <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </address>
        </div>
      </div>
    </AnimatedSection>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container-shell footer-inner">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}</p>
        <p>{personalInfo.location}</p>
        <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
