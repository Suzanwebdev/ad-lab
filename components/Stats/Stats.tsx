"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./Stats.module.css";

type StatConfig = {
  label: string;
  suffix?: string;
  prefix?: string;
  target: number;
  decimals?: number;
};

const CONFIG: StatConfig[] = [
  { label: "Paid media managed annually", prefix: "$", target: 18.4, decimals: 1 },
  { label: "Creative assets shipped per quarter", target: 240 },
  { label: "Average client tenure", suffix: " mo", target: 14 },
  { label: "Accounts on structured testing plans", suffix: "%", target: 100 },
];

function formatValue(target: number, decimals = 0) {
  return decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString();
}

function useAnimatedValue(target: number, enabled: boolean, decimals = 0) {
  const [val, setVal] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let start: number | null = null;
    const duration = 2000;

    const easeOutCubic = (t: number) => {
      const u = 1 - t;
      return 1 - u * u * u;
    };

    const step = (now: number) => {
      if (start === null) start = now;
      const t = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(t);
      setVal(target * eased);
      if (t < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setVal(target);
      }
    };

    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [enabled, target]);

  return decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
}

function StatCard({ item }: { item: StatConfig }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced) {
      queueMicrotask(() => setActive(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const animate = active && !reduced;
  const animated = useAnimatedValue(item.target, animate, item.decimals);
  const display = reduced ? formatValue(item.target, item.decimals) : animated;

  return (
    <div ref={ref} className={styles.card}>
      <p className={styles.value} aria-live="polite">
        {item.prefix}
        {display}
        {item.suffix}
      </p>
      <p className={styles.label}>{item.label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section id="stats" className={`section-padding ${styles.section}`} aria-labelledby="stats-heading">
      <div className="container">
        <Reveal variant="fadeUp">
          <header className={styles.header}>
            <p className={styles.kicker}>Results</p>
            <h2 id="stats-heading" className={styles.title}>
              Numbers that reflect operational rigor, not vanity screenshots
            </h2>
          </header>
        </Reveal>

        <div className={styles.grid}>
          {CONFIG.map((item) => (
            <Reveal key={item.label} variant="fadeUp" delayMs={60}>
              <StatCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
