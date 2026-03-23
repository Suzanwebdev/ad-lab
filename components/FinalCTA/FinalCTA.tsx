import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section id="cta" className={styles.section} aria-labelledby="cta-heading">
      <div className={`container ${styles.inner}`}>
        <Reveal variant="fadeUp">
          <div className={styles.panel}>
            <p className={styles.kicker}>Next step</p>
            <h2 id="cta-heading" className={styles.title}>
              Ready for Meta spend that finally matches your ambition?
            </h2>
            <p className={styles.lead}>
              Book a free consultation. We will review your store, your funnel economics,
              and whether we can drive meaningful growth in the next 90 days.
            </p>
            <div className={styles.actions}>
              <a
                href="mailto:hello@adlab.studio?subject=AD%20LAB%20consultation%20request"
                className={styles.primary}
              >
                Book a free consultation
              </a>
              <p className={styles.fineprint}>
                Prefer a direct line: hello@adlab.studio (replace with your live inbox)
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
