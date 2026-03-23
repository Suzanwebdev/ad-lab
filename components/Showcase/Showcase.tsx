import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./Showcase.module.css";

export function Showcase() {
  return (
    <section
      id="showcase"
      className={`section-padding ${styles.section}`}
      aria-labelledby="showcase-heading"
    >
      <div className="container">
        <div className={styles.layout}>
          <Reveal variant="fadeRight">
            <div className={styles.copy}>
              <p className={styles.kicker}>Method</p>
              <h2 id="showcase-heading" className={styles.title}>
                A before-and-after view of what changes when media gets serious
              </h2>
              <p className={styles.lead}>
                Most accounts do not fail because Meta is broken. They fail because
                testing is random, creative is late, and nobody owns the scoreboard. We
                install a weekly operating rhythm so decisions are obvious.
              </p>
              <ul className={styles.points}>
                <li>Structured tests with clear hypotheses and kill rules</li>
                <li>Creative backlog that matches your offer and objections</li>
                <li>Budget shifts based on incrementality, not vanity metrics</li>
              </ul>
              <Link href="#cta" className={styles.link}>
                Book a free consultation
              </Link>
            </div>
          </Reveal>

          <Reveal variant="fadeLeft" delayMs={100}>
            <div className={styles.visual}>
              <div className={styles.compare}>
                <div className={styles.pane}>
                  <p className={styles.paneLabel}>Before</p>
                  <p className={styles.paneText}>Sparse learning, uneven spend, unclear winners.</p>
                </div>
                <div className={`${styles.pane} ${styles.paneAfter}`}>
                  <p className={styles.paneLabel}>After</p>
                  <p className={styles.paneText}>Repeatable creative cadence and accountable growth.</p>
                </div>
              </div>
              <div className={styles.frame}>
                <Image
                  src="https://picsum.photos/seed/adlab-showcase/1200/760"
                  alt="Side-by-side campaign performance comparison in Ads Manager"
                  fill
                  className={styles.image}
                  sizes="(max-width: 900px) 100vw, 560px"
                />
                <button type="button" className={styles.play} aria-label="Play overview video">
                  <span className={styles.playIcon} aria-hidden />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
