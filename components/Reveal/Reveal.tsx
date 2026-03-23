"use client";

import type { CSSProperties, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Reveal.module.css";

export type RevealVariant =
  | "fadeUp"
  | "fadeLeft"
  | "fadeRight"
  | "scale"
  | "blur";

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  className?: string;
  delayMs?: number;
};

export function Reveal({
  children,
  variant = "fadeUp",
  className = "",
  delayMs = 0,
}: RevealProps) {
  const { ref, visible } = useScrollReveal();
  const style: CSSProperties | undefined =
    delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined;

  return (
    <div
      ref={ref}
      className={`${styles.root} ${styles[variant]} ${
        visible ? styles.visible : ""
      } ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
