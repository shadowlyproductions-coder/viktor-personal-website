import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Certifications from "./components/Certifications.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import PersonalBrand from "./components/PersonalBrand.jsx";
import CareerDirection from "./components/CareerDirection.jsx";
import Contact, { Footer } from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Certifications />
        <Experience />
        <Skills />
        <PersonalBrand />
        <CareerDirection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
