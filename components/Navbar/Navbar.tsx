"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSectionSpy } from "@/hooks/useSectionSpy";
import styles from "./Navbar.module.css";

const NAV_SECTION_IDS = [
  "hero",
  "trusted-by",
  "features",
  "showcase",
  "testimonials",
  "stats",
  "faq",
] as const;

const NAV_LINKS: { href: string; label: string; id: string }[] = [
  { href: "#hero", label: "Overview", id: "hero" },
  { href: "#trusted-by", label: "Trusted", id: "trusted-by" },
  { href: "#features", label: "Capabilities", id: "features" },
  { href: "#showcase", label: "Method", id: "showcase" },
  { href: "#testimonials", label: "Stories", id: "testimonials" },
  { href: "#stats", label: "Results", id: "stats" },
  { href: "#faq", label: "FAQ", id: "faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useSectionSpy(NAV_SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [menuOpen]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      data-scrolled={scrolled}
    >
      <div className={`container ${styles.inner}`}>
        <Link href="#hero" className={styles.brand} aria-label="AD LAB home">
          <span className={styles.brandMark} aria-hidden />
          <span className={styles.brandText}>AD LAB</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.links}>
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`${styles.link} ${
                    activeId === item.id ? styles.linkActive : ""
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="#cta" className={styles.cta} onClick={() => setMenuOpen(false)}>
            Book a free consultation
          </Link>
          <button
            type="button"
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`${styles.mobile} ${menuOpen ? styles.mobileOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.mobileList}>
          {NAV_LINKS.map((item) => (
            <li key={`m-${item.id}`}>
              <Link href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#cta" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
              Book a free consultation
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
