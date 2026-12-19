import React from "react";
import { capabilities } from "../content/profile.js";
import SectionHead from "./SectionHead.jsx";

export default function Capabilities() {
  return (
    <section className="section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHead index="03" id="capabilities" title="What I bring">
          Three crafts that usually sit with three people. I can take an idea through all of them.
        </SectionHead>
        <div className="caps">
          {capabilities.map((c, i) => (
            <article className="cap reveal" key={c.title}>
              <p className="cap__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="cap__title">{c.title}</h3>
              <p className="cap__text">{c.text}</p>
              <ul className="tags" aria-label={`${c.title} tools`}>
                {c.tools.map((t) => (
                  <li className="tag" key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
