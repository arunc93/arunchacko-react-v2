import React, { useState } from "react";
import { profile, socials } from "../content/profile.js";
import { isTodo } from "../content/profile.js";
import { textOf } from "./Fill.jsx";
import { ArrowUpRight, Check, Copy, Mail } from "./Icons.jsx";

export default function Contact() {
  const email = textOf(profile.email);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is still visible to copy by hand */
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__inner reveal">
        <p className="section-head__index" aria-hidden="true">05</p>
        <h2 className="contact__title" id="contact-title">
          Hiring for design, motion or front-end?
          <span> Let's talk.</span>
        </h2>
        <p className="contact__lead">
          Tell me about the role or the project. Email is the quickest way to reach me.
        </p>

        <div className="contact__actions">
          {email ? (
            <>
              <a className="btn btn--primary btn--large" href={`mailto:${email}`}>
                <Mail /> {email}
              </a>
              <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
                {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy email"}
              </button>
            </>
          ) : (
            <span className="btn btn--primary btn--large todo" title="To fill: add your email address">
              <Mail /> To fill: your email address
            </span>
          )}
          {profile.phone ? (
            <a className="btn btn--ghost" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          ) : null}
        </div>

        <ul className="socials" aria-label="Profiles">
          {socials.map((s) =>
            isTodo(s.href) ? (
              <li key={s.name}>
                <span className="social todo" title={`To fill: ${s.href.hint}`}>{s.name}</span>
              </li>
            ) : (
              <li key={s.name}>
                <a className="social" href={s.href} target="_blank" rel="noopener noreferrer me">
                  {s.name} <ArrowUpRight width={16} height={16} />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  );
}
