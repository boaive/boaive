"use client";

import { useId, useState, type CSSProperties } from "react";
import styles from "./FaqSection.module.css";

type Item = { readonly q: string; readonly a: string };

/** Accordion: one answer open at a time. Closed answers stay in the DOM (for search and no-JS) but are inert. */
export function FaqList({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <ol role="list" className={styles.list}>
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <li
            key={q}
            className={styles.item}
            data-open={isOpen ? "" : undefined}
            data-reveal=""
            style={{ "--reveal-i": i % 4 } as CSSProperties}
          >
            <h3 className={styles.question}>
              <button
                id={btnId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className={`${styles.index} mono`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`${styles.questionText} t-h4 legible`}>{q}</span>
                <span className={styles.toggle} aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className={styles.panel} inert={!isOpen}>
              <div className={styles.panelInner}>
                <p className={`${styles.answer} legible`}>{a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
