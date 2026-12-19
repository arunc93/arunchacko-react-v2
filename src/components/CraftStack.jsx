import React from "react";

/**
 * The hero illustration: one idea moving through Arun's three crafts.
 * A design artboard, a motion timeline and the code that renders it.
 * Purely decorative, so it is hidden from screen readers.
 */
export default function CraftStack() {
  return (
    <div className="craft" aria-hidden="true">
      <div className="craft__card craft__card--design">
        <div className="craft__bar">
          <span>Design</span>
          <span className="craft__dots"><i /><i /><i /></span>
        </div>
        <div className="artboard">
          <div className="artboard__sun" />
          <div className="artboard__title" />
          <div className="artboard__line" />
          <div className="artboard__line artboard__line--short" />
          <div className="artboard__swatches"><i /><i /><i /><i /></div>
        </div>
      </div>

      <div className="craft__card craft__card--motion">
        <div className="craft__bar">
          <span>Motion</span>
          <span className="craft__time">00:12</span>
        </div>
        <div className="timeline">
          {[0, 1, 2].map((row) => (
            <div className="timeline__row" key={row}>
              <span className="timeline__clip" />
              <span className="timeline__key" />
              <span className="timeline__key" />
            </div>
          ))}
          <span className="timeline__head" />
        </div>
      </div>

      <div className="craft__card craft__card--code">
        <div className="craft__bar">
          <span>Code</span>
          <span className="craft__file">Episode.jsx</span>
        </div>
        <pre className="code">
          <code>
            <span className="tok-k">export const</span> <span className="tok-f">Episode</span> = () =&gt; (
            {"\n"}  &lt;<span className="tok-t">Scene</span> <span className="tok-a">style</span>=<span className="tok-s">"bold"</span>&gt;
            {"\n"}    &lt;<span className="tok-t">Title</span> <span className="tok-a">in</span>={"{"}<span className="tok-n">12</span>{"}"} /&gt;
            {"\n"}    &lt;<span className="tok-t">Idea</span> <span className="tok-a">from</span>=<span className="tok-s">"book"</span> /&gt;
            {"\n"}  &lt;/<span className="tok-t">Scene</span>&gt;
            {"\n"});
          </code>
        </pre>
      </div>
    </div>
  );
}
