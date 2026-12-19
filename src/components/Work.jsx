import React from "react";
import { work } from "../content/profile.js";
import Fill, { textOf } from "./Fill.jsx";
import Cover from "./Cover.jsx";
import SectionHead from "./SectionHead.jsx";
import { ArrowUpRight } from "./Icons.jsx";

function CaseStudy({ project, index }) {
  const link = textOf(project.link);
  const titleId = `case-${project.id}`;
  return (
    <article className="case reveal" aria-labelledby={titleId}>
      <Cover project={project} index={index} />
      <div className="case__body">
        <p className="case__kicker">
          <Fill value={project.kicker} />
          {project.suggested ? (
            <span className="chip chip--suggested" title="Suggested from your own channels and tools. Keep, edit or remove.">
              Suggested · confirm
            </span>
          ) : null}
        </p>
        <h3 className="case__title" id={titleId}>
          <Fill value={project.title} />
        </h3>
        <Fill as="p" className="case__summary" value={project.summary} />
        <p className="case__role">
          <span className="case__label">Role</span> <Fill value={project.role} />
        </p>

        <div className="case__story">
          <div>
            <h4 className="case__label">The problem</h4>
            <Fill as="p" value={project.problem} />
          </div>
          <div>
            <h4 className="case__label">What I did</h4>
            <ul className="case__steps">
              {project.approach.map((step, i) => (
                <Fill as="li" key={i} value={step} />
              ))}
            </ul>
          </div>
          <div className="case__result">
            <h4 className="case__label">The result</h4>
            <Fill as="p" value={project.outcome} />
          </div>
        </div>

        <div className="case__foot">
          <ul className="tags" aria-label="Tools and skills">
            {project.tools.map((t) => (
              <li className="tag" key={t}>{t}</li>
            ))}
          </ul>
          {link ? (
            <a className="text-link" href={link} target="_blank" rel="noopener noreferrer">
              View project <ArrowUpRight width={16} height={16} />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : project.link ? (
            <span className="text-link todo" title={`To fill: ${project.link.hint}`}>
              View project <ArrowUpRight width={16} height={16} />
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead index="01" id="work" title="Selected work">
          Projects where I owned the idea, the look and the build. Each one says what the problem was, what I did and what changed.
        </SectionHead>
        <div className="cases">
          {work.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
