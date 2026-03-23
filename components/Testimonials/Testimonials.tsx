"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./Testimonials.module.css";

const ITEMS = [
  {
    quote:
      "They rebuilt our account structure in two weeks. Creative testing finally matched our margins, and we stopped flying blind on spend.",
    name: "Elena Marquez",
    role: "Founder, Velvet Cart",
    avatar: "https://picsum.photos/seed/adlab-t1/160/160",
  },
  {
    quote:
      "The weekly review is uncomfortably clear in the best way. We always know what we are testing next and why it matters.",
    name: "Jordan Patel",
    role: "CMO, Harbor Athletic",
    avatar: "https://picsum.photos/seed/adlab-t2/160/160",
  },
  {
    quote:
      "We went from patchy results to a stable acquisition engine. The team communicates like partners, not a vendor ticket queue.",
    name: "Samira Cho",
    role: "Head of Growth, Lumen Skincare",
    avatar: "https://picsum.photos/seed/adlab-t3/160/160",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduced || paused) return;
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % ITEMS.length);
    }, 5000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused, reduced]);

  const go = (direction: 1 | -1) => {
    setIndex((i) => {
      const next = i + direction;
      if (next < 0) return ITEMS.length - 1;
      if (next >= ITEMS.length) return 0;
      return next;
    });
  };

  return (
    <section
      id="testimonials"
      className={`section-padding ${styles.section}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <Reveal variant="fadeUp">
          <header className={styles.header}>
            <p className={styles.kicker}>Proof</p>
            <h2 id="testimonials-heading" className={styles.title}>
              Teams hire AD LAB when performance has to be explainable
            </h2>
          </header>
        </Reveal>

        <Reveal variant="scale" delayMs={80}>
          <div
            className={styles.carousel}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className={styles.viewport} aria-live="polite">
              <div
                className={styles.track}
                style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
              >
                {ITEMS.map((item) => (
                  <article key={item.name} className={styles.slide}>
                    <div className={styles.card}>
                      <p className={styles.quote}>{item.quote}</p>
                      <div className={styles.person}>
                        <div className={styles.avatar}>
                          <Image
                            src={item.avatar}
                            alt=""
                            width={56}
                            height={56}
                            className={styles.avatarImage}
                          />
                        </div>
                        <div>
                          <p className={styles.name}>{item.name}</p>
                          <p className={styles.role}>{item.role}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.arrow}
                aria-label="Previous testimonial"
                onClick={() => go(-1)}
              >
                <span className={styles.arrowIcon} data-dir="prev" aria-hidden />
              </button>
              <div className={styles.dots} role="tablist" aria-label="Testimonials">
                {ITEMS.map((_, i) => (
                  <button
                    key={String(i)}
                    type="button"
                    className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.arrow}
                aria-label="Next testimonial"
                onClick={() => go(1)}
              >
                <span className={styles.arrowIcon} data-dir="next" aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
