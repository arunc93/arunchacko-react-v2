import React from "react";

export default function SectionHead({ index, id, title, children }) {
  return (
    <header className="section-head reveal">
      <p className="section-head__index" aria-hidden="true">{index}</p>
      <h2 className="section-head__title" id={`${id}-title`}>{title}</h2>
      {children ? <p className="section-head__lead">{children}</p> : null}
    </header>
  );
}
