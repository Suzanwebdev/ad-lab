import Image from "next/image";
import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./Features.module.css";

const ITEMS = [
  {
    title: "Acquisition architecture",
    body: "We map your funnel, economics, and creative constraints so spend goes toward audiences and offers that can actually scale.",
    image: "/images/feature-acquisition-funnel.png",
    alt: "Marketing funnel diagram mapping audience data, creative constraints, and conversion stages to scalable spend",
    align: "left" as const,
  },
  {
    title: "Creative that survives learning",
    body: "Hooks, angles, and iterations ship on a weekly cadence. We treat creative as a system, not a one-off asset drop.",
    image: "/images/feature-creative-system.png",
    alt: "Creative workflow diagram with hooks, angles, iterations, and weekly cadence for Meta ads",
    align: "right" as const,
  },
  {
    title: "Measurement you can trust",
    body: "Clean event setup, disciplined naming, and reporting you can hand to finance. You get clarity on what is working and why.",
    image: "/images/feature-measurement-dashboard.png",
    alt: "Analytics dashboard on a monitor showing event setups, naming conventions, and financial reports",
    align: "left" as const,
  },
];

export function Features() {
  return (
    <section
      id="features"
      className={`section-padding ${styles.section}`}
      aria-labelledby="features-heading"
    >
      <div className="container">
        <Reveal variant="fadeUp">
          <header className={styles.intro}>
            <p className={styles.kicker}>Capabilities</p>
            <h2 id="features-heading" className={styles.heading}>
              Built for brands that want scale without chaos
            </h2>
            <p className={styles.lead}>
              If you are stuck reaching cold audiences or your account feels fragile, we
              install structure: testing plans, creative pipelines, and performance
              reviews that turn spend into signal.
            </p>
          </header>
        </Reveal>

        <div className={styles.list}>
          {ITEMS.map((item, index) => (
            <article
              key={item.title}
              className={`${styles.row} ${
                item.align === "right" ? styles.rowReverse : ""
              }`}
            >
              <Reveal variant={item.align === "right" ? "fadeRight" : "fadeLeft"} delayMs={index * 90}>
                <div className={styles.media}>
                  <div className={styles.mediaInner}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className={styles.mediaImage}
                      sizes="(max-width: 900px) 100vw, 480px"
                    />
                  </div>
                </div>
              </Reveal>
              <Reveal variant="fadeUp" delayMs={index * 90 + 60}>
                <div className={styles.text}>
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.body}>{item.body}</p>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
