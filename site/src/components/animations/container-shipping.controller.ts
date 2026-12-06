/**
 * Presentation only. Events carry no form values and never change host results.
 * Each instance owns its animation handles, focus and BFCache-safe lifecycle.
 */
declare global {
  interface Window {
    __sattvaShippingNavigation?: { pending: boolean };
  }
}

type State =
  | "idle"
  | "playing"
  | "completed"
  | "skipped"
  | "reduced-motion"
  | "unavailable"
  | "disposed";

function createController(root: HTMLElement) {
  const skip = root.querySelector<HTMLButtonElement>("[data-shipping-skip]");
  const floating = root.dataset.context === "header-navigation";
  const host = floating ? null : root.closest("form");
  const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let state: State = "idle";
  let generation = 0;
  let handles: Animation[] = [];
  let previousFocus: HTMLElement | null = null;
  let listeners: AbortController | null = null;
  let observer: IntersectionObserver | null = null;
  let isIntersecting: boolean | null = null;
  let disposed = false;

  function setState(next: State) {
    state = next;
    root.dataset.state = next;
  }

  function clearHandles() {
    generation += 1;
    handles.forEach((animation) => {
      try {
        animation.cancel();
      } catch {
        // One handle must not prevent cancelling the rest of the run.
      }
    });
    handles = [];
  }

  // Inline feedback must never play unseen. The retained observer state
  // covers clipping; the synchronous bounds check covers playback before
  // the first asynchronous observer callback. Floating feedback starts
  // hidden (zero bounds), so it is exempt from both checks.
  function isInlineVisible() {
    if (floating) return true;
    if (isIntersecting === false) return false;
    const rect = root.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    return (
      rect.bottom > 0 && rect.right > 0 &&
      rect.top < viewportHeight && rect.left < viewportWidth
    );
  }

  // Natural completion/cancellation must not remove a focused timed control.
  // Keep it until blur; only a deliberate Skip may restore focus elsewhere.
  function settleControl() {
    if (!skip || document.activeElement === skip) return;
    skip.hidden = true;
    if (floating) root.hidden = true;
  }

  function cancel(next: State = "idle") {
    clearHandles();
    setState(next);
    settleControl();
  }

  function onSkip() {
    cancel("skipped");
    if (skip && document.activeElement === skip) {
      const target =
        previousFocus?.isConnected && !root.contains(previousFocus) &&
        !previousFocus.matches(":disabled, [hidden], [inert]")
          ? previousFocus
          : null;
      target?.focus({ preventScroll: true });
      if (document.activeElement === skip) {
        document.querySelector<HTMLElement>("main[tabindex='-1']")
          ?.focus({ preventScroll: true });
      }
    }
    settleControl();
  }

  function play() {
    if (disposed || !listeners || document.hidden || !root.isConnected) return;
    clearHandles();
    if (motion?.matches) {
      setState("reduced-motion");
      settleControl();
      return;
    }
    if (!motion || typeof motion.addEventListener !== "function") {
      cancel("unavailable");
      return;
    }

    const boxes = root.querySelectorAll<SVGElement>("[data-shipping-box]");
    const doors = root.querySelectorAll<SVGElement>("[data-shipping-door]");
    const container = root.querySelector<SVGElement>("[data-shipping-container]");
    const vessel = root.querySelector<SVGElement>("[data-shipping-vessel]");
    const departure = root.querySelector<SVGElement>("[data-shipping-departure]");
    const quay = root.querySelector<SVGElement>("[data-shipping-quay]");
    if (
      !skip || boxes.length !== 3 || doors.length !== 2 || !container ||
      !vessel || !departure || !quay || typeof container.animate !== "function"
    ) {
      cancel("unavailable");
      return;
    }

    if (!isInlineVisible()) {
      cancel("idle");
      return;
    }

    if (!root.contains(document.activeElement)) {
      previousFocus = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    }
    root.hidden = false;
    skip.hidden = false;
    setState("playing");
    const run = generation;
    const ready: Promise<Animation>[] = [];

    function animate(element: SVGElement, frames: Keyframe[], delay: number, duration: number) {
      const animation = element.animate(frames, {
        delay, duration, fill: "both", easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      });
      // Register before touching `finished`: if the completion promise is
      // unavailable, the outer catch must still be able to cancel this run.
      handles.push(animation);
      const finished = animation.finished as Promise<Animation> | undefined;
      if (!finished || typeof finished.catch !== "function") {
        throw new TypeError("Animation finished promise unavailable");
      }
      // Attach rejection handling immediately, including partially created runs.
      ready.push(finished.catch(() => animation));
    }

    try {
      const startTime = document.timeline.currentTime;
      boxes.forEach((box, index) => {
        animate(box, [
          { transform: "translate(0px, 0px)" },
          { transform: `translate(${136 - index * 8}px, -6px)` },
        ], index * 120, 310);
      });
      doors.forEach((door) => animate(door, [
        { transform: "scaleX(0.06)" }, { transform: "scaleX(1)" },
      ], 550, 200));
      animate(container, [
        { transform: "translate(0px, 0px)" }, { transform: "translate(-8px, 8px)" },
      ], 750, 250);
      animate(vessel, [{ opacity: 0 }, { opacity: 1 }], 750, 180);
      animate(quay, [{ opacity: 1 }, { opacity: 0 }], 750, 180);
      animate(departure, [
        { transform: "translateX(0px)" }, { transform: "translateX(40px)" },
      ], 1000, 400);
      // One clock for the entire 1400ms sequence, not chained timers.
      if (startTime !== null) handles.forEach((animation) => { animation.startTime = startTime; });
      void Promise.all(ready).then(() => {
        if (run !== generation || disposed || !root.isConnected) return;
        setState("completed");
        settleControl();
      });
    } catch {
      cancel("unavailable");
    }
  }

  function consumeNavigation() {
    const bridge = window.__sattvaShippingNavigation;
    if (!floating || !bridge?.pending) return;
    bridge.pending = false;
    play();
  }

  function onVisibility() {
    if (document.hidden) cancel();
  }

  function onMotion() {
    if (motion?.matches) cancel("reduced-motion");
  }

  function onBlur() {
    if (state !== "playing") settleControl();
  }

  function resume() {
    if (disposed || listeners) return;
    listeners = new AbortController();
    settleControl();
    const options = { signal: listeners.signal };
    skip?.addEventListener("click", onSkip, options);
    skip?.addEventListener("blur", onBlur, options);
    document.addEventListener("visibilitychange", onVisibility, options);
    motion?.addEventListener?.("change", onMotion, options);
    host?.addEventListener("sattva:shipping-play", play, options);
    host?.addEventListener("sattva:shipping-cancel", () => cancel(), options);
    if (floating) {
      window.addEventListener("sattva:shipping-navigation-ready", consumeNavigation, options);
      consumeNavigation();
    } else if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        isIntersecting = entries.some((entry) => entry.isIntersecting);
        if (!isIntersecting && state === "playing") cancel();
      });
      observer.observe(root);
    }
  }

  function suspend() {
    cancel();
    listeners?.abort();
    listeners = null;
    observer?.disconnect();
    observer = null;
    isIntersecting = null;
  }

  function onPageShow(event: PageTransitionEvent) {
    if (event.persisted) {
      // Restore local handlers exactly once, but never replay a cached run.
      if (floating && window.__sattvaShippingNavigation) {
        window.__sattvaShippingNavigation.pending = false;
      }
      resume();
    }
  }

  // These two listeners survive suspension; disposal removes them as well.
  window.addEventListener("pagehide", suspend);
  window.addEventListener("pageshow", onPageShow);
  resume();

  return {
    dispose() {
      disposed = true;
      suspend();
      setState("disposed");
      window.removeEventListener("pagehide", suspend);
      window.removeEventListener("pageshow", onPageShow);
    },
  };
}

export function defineShippingFeedback() {
  if (!("customElements" in window) || customElements.get("shipping-feedback")) return;
  customElements.define("shipping-feedback", class extends HTMLElement {
    private controller?: ReturnType<typeof createController>;

    connectedCallback() {
      // A decorative/API failure must never interrupt the demo's own script.
      try {
        this.controller ??= createController(this);
      } catch {
        this.dataset.state = "unavailable";
      }
    }

    disconnectedCallback() {
      this.controller?.dispose();
      this.controller = undefined;
    }
  });
}
