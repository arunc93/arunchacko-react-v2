import React, { useEffect, useState } from "react";
import { profile } from "../content/profile.js";
import { textOf } from "./Fill.jsx";
import { Close, Download, Menu, Moon, Sun } from "./Icons.jsx";

export const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "capabilities", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Header({ theme, onToggleTheme, active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const resume = textOf(profile.resumePdf);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = theme === "dark";

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
          <span className="brand__mark" aria-hidden="true">AC</span>
          <span className="brand__name">{profile.name}</span>
        </a>

        <nav className={`nav${open ? " is-open" : ""}`} id="site-nav" aria-label="Main">
          <ul className="nav__list">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  className="nav__link"
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            title={dark ? "Light theme" : "Dark theme"}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            className={`btn btn--small btn--ghost header-resume${resume ? "" : " todo"}`}
            href={resume ? `./${resume}` : "#about"}
            download={resume ? "" : undefined}
            title={resume ? "Download résumé (PDF)" : "To fill: add your résumé PDF"}
          >
            <Download width={16} height={16} /> Résumé
          </a>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
