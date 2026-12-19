import React from "react";
import Header, { NAV } from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Brands from "./components/Brands.jsx";
import Work from "./components/Work.jsx";
import Experience from "./components/Experience.jsx";
import Capabilities from "./components/Capabilities.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useTheme from "./hooks/useTheme.js";
import useActiveSection from "./hooks/useActiveSection.js";
import useReveal from "./hooks/useReveal.js";

const SECTION_IDS = NAV.map((n) => n.id);

export default function App() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(SECTION_IDS);
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} onToggleTheme={toggle} active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Brands />
        <Work />
        <Experience />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
