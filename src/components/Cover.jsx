import React from "react";
import { isTodo } from "../content/profile.js";

/**
 * A designed cover for a project that has no image yet. Set `image` on the
 * project in profile.js to show a real cover instead.
 */
export default function Cover({ project, index }) {
  if (project.image) {
    return (
      <div className="cover cover--image">
        <img src={project.image} alt={project.imageAlt || ""} loading="lazy" decoding="async" />
      </div>
    );
  }
  const [a, b] = project.accent;
  const title = isTodo(project.title) ? "Your project" : project.title;
  const initials = title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div
      className={`cover cover--v${index % 3}`}
      style={{ "--c1": a, "--c2": b }}
      aria-hidden="true"
    >
      <span className="cover__grid" />
      <span className="cover__shape cover__shape--a" />
      <span className="cover__shape cover__shape--b" />
      <span className="cover__mono">{initials}</span>
      <span className="cover__num">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}
