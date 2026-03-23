import styles from "./Footer.module.css";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden />
          <span className={styles.name}>AD LAB</span>
        </div>

        <nav className={styles.nav} aria-label="Footer">
          <a href="#cta" className={styles.link}>
            Consultation
          </a>
          <a href="#faq" className={styles.link}>
            FAQ
          </a>
          <a href="mailto:privacy@adlab.studio" className={styles.link}>
            Privacy
          </a>
          <a href="mailto:legal@adlab.studio" className={styles.link}>
            Terms
          </a>
          <a href="mailto:hello@adlab.studio" className={styles.link}>
            Contact
          </a>
        </nav>

        <div className={styles.social}>
          <a
            href="https://www.instagram.com/"
            className={styles.socialLink}
            aria-label="Instagram"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden>
              <path
                fill="currentColor"
                d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5ZM17.5 6.5a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z"
              />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/"
            className={styles.socialLink}
            aria-label="Facebook"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden>
              <path
                fill="currentColor"
                d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.7-1.6h1.7V4.2c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.5H7v3.2h2.7V22h3.8Z"
              />
            </svg>
          </a>
          <a
            href="https://wa.me/"
            className={styles.socialLink}
            aria-label="WhatsApp"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden>
              <path
                fill="currentColor"
                d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 6.7 12.4l.2.3-1.4 5-5-1.3-.6.3A8 8 0 1 1 12 4Zm3.7 11.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.9 1c-.2.2-.4.2-.7.1-.4-.2-1.3-.5-2.4-1.6-.9-.9-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.4-.5c.1-.1.2-.3.3-.5.1-.2 0-.4-.1-.5l-1.7-1.6c-.2-.2-.4-.2-.6-.1h-.7c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.2.2 1.9 2.9 4.6 4.6.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1Z"
              />
            </svg>
          </a>
        </div>

        <p className={styles.copy}>
          {YEAR} AD LAB. All rights reserved. Built for performance marketing teams.
        </p>
      </div>
    </footer>
  );
}
