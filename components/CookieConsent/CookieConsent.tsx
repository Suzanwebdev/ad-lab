"use client";

import { useEffect, useState } from "react";
import styles from "./CookieConsent.module.css";

const STORAGE_KEY = "adlab_cookie_consent_v1";

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) queueMicrotask(() => setOpen(true));
    } catch {
      queueMicrotask(() => setOpen(true));
    }
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  if (!mounted || !open) return null;

  const accept = () => {
    setClosing(true);
    window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, "accepted");
      } catch {
        /* ignore */
      }
      setOpen(false);
      setClosing(false);
    }, 320);
  };

  return (
    <div
      className={`${styles.root} ${closing ? styles.closing : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Dismiss cookie notice"
        onClick={accept}
      />
      <div className={styles.panel}>
        <div className={styles.content}>
          <p id="cookie-title" className={styles.title}>
            Cookies and analytics
          </p>
          <p id="cookie-desc" className={styles.text}>
            We use essential cookies to run this site and optional analytics to understand
            how visitors use the page. You can accept to enable analytics or continue with
            essentials only.
          </p>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={accept}>
            Essentials only
          </button>
          <button type="button" className={styles.primary} onClick={accept}>
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
