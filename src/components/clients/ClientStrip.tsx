import { clientsCopy } from "@/content/home";
import { clients } from "@/data/clients";
import styles from "./ClientStrip.module.css";

/** The clients strip, shared by the studio chapter and the /work archive. */
export function ClientStrip({ id, className }: { id: string; className?: string }) {
  return (
    <div className={[styles.strip, className].filter(Boolean).join(" ")} data-reveal="">
      <p id={id} className={`${styles.label} mono`}>
        {clientsCopy.label}
      </p>
      <ul role="list" className={styles.list} aria-labelledby={id}>
        {clients.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
