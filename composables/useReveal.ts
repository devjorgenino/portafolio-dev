/**
 * Scroll-reveal system.
 *
 * Any element with `data-reveal` starts hidden (see main.css) and gains the
 * `is-revealed` class once it enters the viewport. A `data-reveal-delay="120"`
 * attribute maps to the `--reveal-delay` CSS variable for staggered entries.
 *
 * Works on the client only; under `prefers-reduced-motion` the CSS keeps
 * content visible from the start. `scanReveals()` can be called again after
 * dynamic content is inserted.
 */

let observer: IntersectionObserver | null = null;

function createObserver(): IntersectionObserver {
  return new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const delay = el.dataset.revealDelay;
        if (delay) {
          el.style.setProperty("--reveal-delay", `${delay}ms`);
        }
        el.classList.add("is-revealed");
        observer?.unobserve(el);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
}

export function useReveal() {
  function scanReveals(scope: ParentNode = document) {
    if (import.meta.server) return;
    if (!observer) observer = createObserver();
    const targets = scope.querySelectorAll<HTMLElement>("[data-reveal]");
    targets.forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      observer?.observe(el);
    });
  }

  return { scanReveals };
}
