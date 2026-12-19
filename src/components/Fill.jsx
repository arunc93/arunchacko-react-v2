import React from "react";
import { isTodo } from "../content/profile.js";

/** Plain text of a content value, or "" while it is still a placeholder. */
export const textOf = (value) => (isTodo(value) ? "" : value ?? "");

/**
 * Renders a content value. Placeholders show as a dashed marker: a suggested
 * wording to confirm, or a "To fill" hint when nothing is known yet.
 */
export default function Fill({ value, as: Tag = "span", className = "" }) {
  if (!isTodo(value)) return <Tag className={className || undefined}>{value}</Tag>;
  const label = `To fill: ${value.hint}`;
  return (
    <Tag className={`${className} todo`.trim()} title={label} data-todo={value.hint}>
      {value.suggestion ? (
        value.suggestion
      ) : (
        <span className="todo__hint">{label}</span>
      )}
    </Tag>
  );
}
