import React from "react";
import { profile, quickFacts } from "../content/profile.js";
import Fill, { textOf } from "./Fill.jsx";
import { ArrowDown, Mail } from "./Icons.jsx";
import CraftStack from "./CraftStack.jsx";

export default function Hero() {
  const email = textOf(profile.email);
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="status">
            <span className="status__dot" aria-hidden="true" />
            <Fill value={profile.availability} />
          </p>
          <h1 className="hero__title" id="hero-title">
            <span className="hero__name">{profile.name}</span>
            <span className="hero__role">{profile.role}</span>
          </h1>
          <p className="hero__lead">{profile.headline}</p>
          <Fill as="p" className="hero__intro" value={profile.intro} />

          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">
              See selected work <ArrowDown width={18} height={18} />
            </a>
            <a
              className={`btn btn--secondary${email ? "" : " todo"}`}
              href={email ? `mailto:${email}` : "#contact"}
              title={email ? undefined : "To fill: add your email address"}
            >
              <Mail width={18} height={18} /> Email me
            </a>
          </div>

          <p className="hero__meta">
            <Fill value={profile.location} />
          </p>
        </div>

        <CraftStack />
      </div>

      <div className="container">
        <dl className="facts">
          {quickFacts.map((fact) => (
            <div className="facts__item" key={fact.label}>
              <dt className="facts__label">{fact.label}</dt>
              <dd className="facts__value">
                <Fill value={fact.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
