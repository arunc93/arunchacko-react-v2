import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";
import { NAV } from "./components/Header.jsx";
import { isTodo, work } from "./content/profile.js";

describe("portfolio", () => {
  it("leads with the name and role", () => {
    render(<App />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Arun Chacko");
    expect(h1).toHaveTextContent("Visual Designer & Developer");
  });

  it("has a section for every menu link", () => {
    const { container } = render(<App />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    for (const item of NAV) {
      const link = within(nav).getByRole("link", { name: item.label });
      expect(link).toHaveAttribute("href", `#${item.id}`);
      expect(container.querySelector(`section#${item.id}`)).not.toBeNull();
    }
  });

  it("shows every case study, and none of the old template projects", () => {
    render(<App />);
    for (const p of work.filter((w) => !isTodo(w.title))) {
      expect(screen.getByRole("heading", { level: 3, name: p.title })).toBeInTheDocument();
    }
    expect(screen.queryByText(/Online Cinema|E-Shop|Games Forum/)).toBeNull();
  });

  it("keeps the main call to action pointed at the work", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: /see selected work/i })).toHaveAttribute("href", "#work");
  });

  it("never links to placeholder accounts", () => {
    const { container } = render(<App />);
    const hrefs = [...container.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
    for (const href of hrefs) {
      expect(href).not.toMatch(/yourusername|yourname|yourportfolio/);
    }
  });

  it("switches and remembers the theme", () => {
    document.documentElement.dataset.theme = "light";
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /switch to dark theme/i }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("opens and closes the mobile menu", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: /open menu/i });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: /open menu/i })).toHaveAttribute("aria-expanded", "false");
  });
});
