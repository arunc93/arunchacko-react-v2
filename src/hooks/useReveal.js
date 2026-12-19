import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Content is visible by default;
 * the effect is only added when the browser supports it and the visitor
 * hasn't asked for reduced motion.
 */
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") return undefined;
    const root = document.documentElement;
    root.classList.add("can-reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    const show = () => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    window.addEventListener("beforeprint", show);
    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", show);
      root.classList.remove("can-reveal");
    };
  }, []);
}
