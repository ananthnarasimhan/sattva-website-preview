/**
 * Route B scroll-reveal controller (plan §5). One-shot fade/rise reveals
 * for `[data-reveal]` elements; the hidden pre-reveal state exists only
 * under the `route-b-reveal` class added here, so no-JS, print and
 * reduced-motion users always see final content.
 */
declare global {
  interface Window {
    __sattvaRouteBReveal?: boolean;
  }
}

const SAFETY_DELAY_MS = 2500;

let observer: IntersectionObserver | null = null;
let motionQuery: MediaQueryList | null = null;
let safetyTimer: ReturnType<typeof setTimeout> | null = null;
const pending = new Set<HTMLElement>();

function stopObserving(): void {
  observer?.disconnect();
  observer = null;
  if (safetyTimer !== null) {
    clearTimeout(safetyTimer);
    safetyTimer = null;
  }
}

function revealElement(element: HTMLElement): void {
  element.classList.add("is-revealed");
  pending.delete(element);
  observer?.unobserve(element);
  if (pending.size === 0) stopObserving();
}

function parseDelay(element: HTMLElement): number {
  const raw = element.getAttribute("data-reveal-delay");
  if (raw === null) return 0;
  const value = Number(raw);
  if (!Number.isFinite(value)) return 0;
  return Math.min(600, Math.max(0, value));
}

function onIntersect(entries: IntersectionObserverEntry[]): void {
  for (const entry of entries) {
    if (entry.isIntersecting && entry.target instanceof HTMLElement) {
      revealElement(entry.target);
    }
  }
}

function onSafetyTimeout(): void {
  safetyTimer = null;
  const limit = window.innerHeight * 1.5;
  for (const element of [...pending]) {
    const rect = element.getBoundingClientRect();
    if (rect.top < limit && rect.bottom > 0) revealElement(element);
  }
}

function onMotionChange(): void {
  if (!motionQuery?.matches) return;
  stopObserving();
  pending.clear();
  document.documentElement.classList.remove("route-b-reveal");
  document
    .querySelectorAll<HTMLElement>("[data-reveal]")
    .forEach((element) => {
      element.style.removeProperty("--reveal-delay");
      element.classList.add("is-revealed");
    });
}

function onVisibilityChange(): void {
  if (!document.hidden) return;
  [...pending].forEach(revealElement);
  stopObserving();
}

function onPageShow(): void {
  const hasUnrevealed = [
    ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
  ].some((element) => !element.classList.contains("is-revealed"));
  if (pending.size > 0 || hasUnrevealed) initRouteBReveal();
}

function bindListenersOnce(): void {
  if (window.__sattvaRouteBReveal) return;
  window.__sattvaRouteBReveal = true;
  motionQuery =
    window.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;
  motionQuery?.addEventListener?.("change", onMotionChange);
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("pageshow", onPageShow);
}

export function initRouteBReveal(): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }
  bindListenersOnce();

  if (motionQuery?.matches) return;
  if (typeof IntersectionObserver === "undefined") return;

  // Drop swapped-out nodes (view transitions) and already-revealed ones.
  let pruned = false;
  for (const element of [...pending]) {
    if (!element.isConnected || element.classList.contains("is-revealed")) {
      pending.delete(element);
      pruned = true;
    }
  }
  if (pruned) {
    observer?.disconnect();
    observer = null;
  }

  const fresh: HTMLElement[] = [];
  document
    .querySelectorAll<HTMLElement>("[data-reveal]")
    .forEach((element) => {
      if (element.classList.contains("is-revealed") || pending.has(element)) {
        return;
      }
      pending.add(element);
      element.style.setProperty(
        "--reveal-delay",
        `${parseDelay(element)}ms`,
      );
      fresh.push(element);
    });

  if (pending.size === 0) {
    stopObserving();
    return;
  }

  document.documentElement.classList.add("route-b-reveal");

  let created = false;
  if (!observer) {
    observer = new IntersectionObserver(onIntersect, {
      threshold: 0.15,
      rootMargin: "0px 0px -8% 0px",
    });
    created = true;
  }
  // A fresh observer (or post-prune rebuild) must observe every pending
  // element; an existing one only needs the newcomers. The observer also
  // fires for elements already in the viewport on load.
  (created ? [...pending] : fresh).forEach((element) =>
    observer?.observe(element),
  );

  if (safetyTimer === null) {
    safetyTimer = setTimeout(onSafetyTimeout, SAFETY_DELAY_MS);
  }
}

if (typeof window !== "undefined" && !window.__sattvaRouteBReveal) {
  initRouteBReveal();
}
