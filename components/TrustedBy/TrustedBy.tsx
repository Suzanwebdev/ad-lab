import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./TrustedBy.module.css";

const LOGOS = [
  "Northline Supply",
  "Velvet Cart",
  "Frame & Field",
  "Harbor Athletic",
  "Lumen Skincare",
  "Circuit Audio",
];

export function TrustedBy() {
  return (
    <section
      id="trusted-by"
      className={styles.section}
      aria-labelledby="trusted-heading"
    >
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.header}>
            <p className={styles.kicker}>Social proof</p>
            <h2 id="trusted-heading" className={styles.title}>
              Trusted by teams who need Meta to perform, not posture
            </h2>
            <p className={styles.subtitle}>
              From mid-market e-commerce to lean DTC brands, we help businesses reach a
              wider audience and scale revenue with disciplined testing and creative
              velocity.
            </p>
          </div>
        </Reveal>

        <Reveal variant="fadeUp" delayMs={80}>
          <div className={styles.statsRow} role="presentation">
            <div className={styles.stat}>
              <span className={styles.statValue}>3.2x–6.1x</span>
              <span className={styles.statLabel}>Average blended ROAS across active accounts</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>50+</span>
              <span className={styles.statLabel}>Brands partnered in the last 24 months</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>14-day</span>
              <span className={styles.statLabel}>Sprint to validate offer, angle, and audience fit</span>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scale" delayMs={120}>
          <div className={styles.marqueeWrap} aria-label="Client brands">
            <div className={styles.marquee}>
              {[...LOGOS, ...LOGOS].map((name, i) => (
                <span key={`${name}-${i}`} className={styles.logo}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
