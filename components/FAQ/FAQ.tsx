"use client";

import { useId, useState } from "react";
import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./FAQ.module.css";

const ITEMS = [
  {
    q: "Do you only work with e-commerce brands?",
    a: "E-commerce is a strong fit because creative iteration maps cleanly to SKU economics. We also partner with lead-gen brands when tracking and sales operations are ready for scale.",
  },
  {
    q: "How fast can we see signal?",
    a: "Most accounts show directional clarity within two to three weeks, depending on volume, offer strength, and tracking quality. We do not promise overnight miracles.",
  },
  {
    q: "What do you need from us?",
    a: "Access, assets, and decision-makers who can approve creative and landing changes quickly. Speed of learning beats perfect planning.",
  },
  {
    q: "How do you price engagements?",
    a: "We typically work on a monthly retainer aligned to account complexity, creative volume, and measurement requirements. Your proposal is scoped after a consultation.",
  },
  {
    q: "Will you take over our ad account completely?",
    a: "We operate as the execution layer inside your account with clear ownership: strategy, structure, testing, and reporting. You stay in control of brand and product decisions.",
  },
  {
    q: "What if we had a bad agency experience before?",
    a: "We start with a structured audit and a short validation sprint. If we are not a fit, we will tell you early. No hostage contracts, no mystery fees.",
  },
  {
    q: "Do you run creative production in-house?",
    a: "We coordinate production based on what you need: UGC, studio shoots, and rapid edits. The goal is a steady pipeline, not a single hero asset.",
  },
  {
    q: "How do we get started?",
    a: "Book a free consultation. We will review your store, your numbers, and your constraints, then map a practical next step.",
  },
];

export function FAQ() {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={`section-padding ${styles.section}`} aria-labelledby="faq-heading">
      <div className="container">
        <Reveal variant="fadeUp">
          <header className={styles.header}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="faq-heading" className={styles.title}>
              Straight answers before you ever send a contract
            </h2>
          </header>
        </Reveal>

        <div className={styles.list}>
          {ITEMS.map((item, index) => {
            const panelId = `${baseId}-panel-${index}`;
            const isOpen = open === index;
            return (
              <Reveal key={item.q} variant="fadeUp" delayMs={index * 45}>
                <div className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}>
                  <button
                    type="button"
                    id={`${baseId}-button-${index}`}
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span>{item.q}</span>
                    <span className={styles.icon} aria-hidden />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={`${baseId}-button-${index}`}
                    className={styles.answerWrap}
                    data-open={isOpen}
                  >
                    <div className={styles.answerInner}>
                      <p className={styles.answer}>{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
