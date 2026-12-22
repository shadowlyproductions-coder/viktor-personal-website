import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Plus } from "lucide-react";
import { navItems, personalInfo } from "../data/siteData.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    function updateHeader() {
      setScrolled(window.scrollY > 24);
    }
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header ref={header} className={`site-header ${scrolled || open ? "header-solid" : ""}`}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <nav className="container-shell site-nav" aria-label="Main navigation">
        <a
          href="#home"
          className="wordmark"
          aria-label={`${personalInfo.name} home`}
          onClick={() => setOpen(false)}
        >
          VS<span>.</span>
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="section-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span><Plus size={23} strokeWidth={1.4} aria-hidden="true" /></span>
        </button>
        <ul className="section-menu" id="section-menu" hidden={!open}>
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)}>
                {label}
                <ArrowDownRight aria-hidden="true" size={18} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
