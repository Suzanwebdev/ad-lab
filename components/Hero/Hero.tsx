import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Meta ads that compound</p>
          <h1 id="hero-heading" className={styles.title}>
            We scale businesses with high-converting Meta ads
          </h1>
          <p className={styles.lead}>
            AD LAB pairs disciplined media buying with creative iteration so you reach
            new customers, lift return on ad spend, and build predictable revenue without
            guessing in Ads Manager.
          </p>
          <div className={styles.ctaRow}>
            <Link href="#cta" className={styles.primaryCta}>
              Book a free consultation
            </Link>
            <Link href="#showcase" className={styles.secondaryLink}>
              See how we work
            </Link>
          </div>
          <p className={styles.note}>
            Secondary focus: we help e-commerce brands scale to six figures with Meta ads.
          </p>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualFrame} aria-hidden>
            <div className={styles.mesh} />
            <div className={styles.cardStack}>
              <div className={`${styles.floatingTag} ${styles.tagA}`}>
                <span className={styles.tagLabel}>Avg. blended ROAS</span>
                <span className={styles.tagValue}>4.1x</span>
              </div>
              <div className={`${styles.floatingTag} ${styles.tagB}`}>
                <span className={styles.tagLabel}>Scale window</span>
                <span className={styles.tagValue}>90 days</span>
              </div>
              <div className={styles.mockChrome}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.chromeUrl}>ads.adlab.studio</span>
              </div>
              <div className={styles.mockBody}>
                <div className={styles.mockSidebar}>
                  <span className={styles.mockLine} />
                  <span className={styles.mockLine} />
                  <span className={styles.mockLineShort} />
                </div>
                <div className={styles.mockMain}>
                  <div className={styles.chart}>
                    <span className={styles.chartBar} style={{ height: "42%" }} />
                    <span className={styles.chartBar} style={{ height: "68%" }} />
                    <span className={styles.chartBar} style={{ height: "55%" }} />
                    <span className={styles.chartBar} style={{ height: "82%" }} />
                    <span className={styles.chartBar} style={{ height: "74%" }} />
                  </div>
                  <p className={styles.mockCaption}>Campaign pulse, last 7 days</p>
                </div>
              </div>
            </div>
            <div className={styles.imageShell}>
              <Image
                src="/images/hero-creative-analytics.png"
                alt="Meta ads creative and analytics concept with performance charts and campaign previews"
                fill
                className={styles.heroImage}
                sizes="(max-width: 900px) 100vw, 520px"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
