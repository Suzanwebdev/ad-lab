"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./MobileStickyCTA.module.css";

export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      setVisible(isMobile && window.scrollY > 560);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={`${styles.bar} ${visible ? styles.visible : ""}`}
      aria-hidden={!visible}
    >
      <Link href="#cta" className={styles.cta}>
        Book a free consultation
      </Link>
    </div>
  );
}
