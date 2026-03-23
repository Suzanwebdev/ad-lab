"use client";

import { useEffect, useRef, useState } from "react";

function elementMayBeVisible(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh && rect.bottom > 0;
}

export function useScrollReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      queueMicrotask(() => setVisible(true));
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setVisible(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          finish();
          observer.unobserve(el);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px 20% 0px",
      }
    );

    observer.observe(el);

    const syncCheck = () => {
      if (done) return;
      if (elementMayBeVisible(el)) {
        finish();
        observer.unobserve(el);
      }
    };

    requestAnimationFrame(syncCheck);
    requestAnimationFrame(() => requestAnimationFrame(syncCheck));

    const safety = window.setTimeout(() => {
      if (!done) {
        finish();
        try {
          observer.unobserve(el);
        } catch {
          /* ignore */
        }
      }
    }, 4000);

    return () => {
      window.clearTimeout(safety);
      observer.disconnect();
    };
  }, []);

  return { ref, visible };
}
