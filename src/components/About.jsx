import React from "react";
import { about, profile } from "../content/profile.js";
import Fill, { textOf } from "./Fill.jsx";
import SectionHead from "./SectionHead.jsx";
import { Download, Printer } from "./Icons.jsx";

export default function About() {
  const resume = textOf(profile.resumePdf);
  return (
    <section className="section section--tint" id="about" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__text">
          <SectionHead index="04" id="about" title="About" />
          {about.paragraphs.map((p, i) => (
            <Fill as="p" className="about__para reveal" key={i} value={p} />
          ))}
        </div>

        <aside className="glance reveal" aria-label="At a glance">
          {profile.portrait ? (
            <img className="glance__photo" src={profile.portrait} alt={`Portrait of ${profile.name}`} />
          ) : null}
          <h3 className="glance__title">At a glance</h3>
          <dl className="glance__list">
            <div><dt>Role</dt><dd>{profile.role}</dd></div>
            <div><dt>Based in</dt><dd><Fill value={profile.location} /></dd></div>
            <div><dt>Open to</dt><dd><Fill value={profile.availability} /></dd></div>
            <div><dt>Languages</dt><dd><Fill value={profile.languages} /></dd></div>
          </dl>
          <div className="glance__actions">
            {resume ? (
              <a className="btn btn--primary btn--block" href={`./${resume}`} download>
                <Download width={18} height={18} /> Download résumé (PDF)
              </a>
            ) : (
              <span className="btn btn--primary btn--block todo" title="To fill: add your résumé PDF">
                <Download width={18} height={18} /> Download résumé (PDF)
              </span>
            )}
            <button type="button" className="btn btn--ghost btn--block" onClick={() => window.print()}>
              <Printer width={18} height={18} /> Print this page as a résumé
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
