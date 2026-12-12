import type { CSSProperties } from "react";
import { faqCopy } from "@/content/home";
import { introMessage, whatsappHref } from "@/lib/whatsapp";
import { faqPage } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { ChapterLink } from "@/components/ui/ChapterLink";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Chapter, ChapterLabel } from "./Chapter";
import { FaqList } from "./FaqList";
import styles from "./FaqSection.module.css";

/** FAQ. Flowing chapter between Studio and the surface: the camera keeps rising toward the light. */
export function FaqSection() {
  return (
    <Chapter id="faq" pinned={false} className={styles.section}>
      <div className={styles.inner}>
        <ChapterLabel id="faq" data-reveal="" />
        <h2 id="faq-title" className={`${styles.heading} t-h2 legible`} data-chapter-heading tabIndex={-1} data-reveal="">
          {faqCopy.heading}
        </h2>
        <div className={styles.body}>
          {faqCopy.body.map((para, i) => (
            <p
              key={i}
              className={i === 0 ? "t-lede legible" : "legible"}
              data-reveal=""
              style={{ "--reveal-i": i + 1 } as CSSProperties}
            >
              {para}
            </p>
          ))}
        </div>

        <FaqList items={faqCopy.items} />

        <div className={styles.foot} data-reveal="">
          <p className={`${styles.footText} legible`}>
            <span className="mono">{faqCopy.closing.label}</span>
            <span>{faqCopy.closing.text}</span>
          </p>
          <div className={styles.actions}>
            <Button href={whatsappHref(introMessage())} external icon={<ArrowUpRight />}>
              {faqCopy.whatsappCta}
            </Button>
            <ChapterLink chapter="contact" variant="secondary" icon={<ArrowRight />}>
              {faqCopy.contactCta}
            </ChapterLink>
          </div>
        </div>
      </div>
      <JsonLd data={faqPage(faqCopy.items)} />
    </Chapter>
  );
}
