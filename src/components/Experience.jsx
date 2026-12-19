import React from "react";
import { experience } from "../content/profile.js";
import Fill from "./Fill.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Experience() {
  return (
    <section className="section section--tint" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead index="02" id="experience" title="Experience">
          Where I've worked, what I was responsible for, and what I delivered.
        </SectionHead>
        <ol className="timeline-list">
          {experience.map((job) => (
            <li className="job reveal" key={job.company}>
              <div className="job__logo">
                <img src={job.logo} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="job__main">
                <div className="job__top">
                  <h3 className="job__company">{job.company}</h3>
                  <Fill as="p" className="job__period" value={job.period} />
                </div>
                <Fill as="p" className="job__role" value={job.role} />
                <ul className="job__highlights">
                  {job.highlights.map((h, i) => (
                    <Fill as="li" key={i} value={h} />
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
