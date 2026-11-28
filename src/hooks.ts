import { useEffect, useRef, useState } from "react";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs `update` once per frame while the page scrolls or resizes.
function onScroll(update: () => void) {
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

// 0 when the element's top reaches 85% of the viewport height,
// 1 when its bottom reaches the middle of the viewport.
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(() => (reducedMotion() ? 1 : 0));

  useEffect(() => {
    if (reducedMotion()) return;
    return onScroll(() => {
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const value = (vh * 0.85 - top) / (vh * 0.35 + height);
      setProgress(Math.min(1, Math.max(0, value)));
    });
  }, []);

  return [ref, progress] as const;
}

// For a tall section with a sticky child: 0 when the section's top reaches
// the top of the viewport, 1 when its bottom reaches the bottom, so the
// child stays pinned while the progress runs.
export function usePinProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(
    () =>
      onScroll(() => {
        const el = ref.current;
        if (!el) return;
        const { top, height } = el.getBoundingClientRect();
        const travel = height - window.innerHeight;
        setProgress(travel > 0 ? Math.min(1, Math.max(0, -top / travel)) : 0);
      }),
    [],
  );

  return [ref, progress] as const;
}

// True while the page is scrolling down past the first screenful.
export function useScrollingDown() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    return onScroll(() => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setDown(y > last && y > 120);
      last = y;
    });
  }, []);

  return down;
}

// Shifts the element by `speed` times its parent's distance from the
// viewport centre. Negative speeds make it trail the scroll.
export function useParallax<T extends HTMLElement>(speed: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    return onScroll(() => {
      const parent = ref.current?.parentElement;
      if (!ref.current || !parent) return;
      const { top, height } = parent.getBoundingClientRect();
      const offset = top + height / 2 - window.innerHeight / 2;
      ref.current.style.transform = `translate3d(0, ${offset * speed}px, 0)`;
    });
  }, [speed]);

  return ref;
}

// Index of the item currently crossing the middle of the viewport.
// Items register with `register(index)` and need no other wiring.
export function useActiveIndex() {
  const items = useRef(new Map<number, HTMLElement>());
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const register = (index: number) => (el: HTMLElement | null) => {
    if (el) {
      el.dataset.index = String(index);
      items.current.set(index, el);
    }
  };

  return [register, active] as const;
}

// True once the element has scrolled into view.
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, seen] as const;
}
