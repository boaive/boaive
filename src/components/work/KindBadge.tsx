import { kindLabel, stageLabel } from "@/data/projects";
import type { Project } from "@/data/types";
import styles from "./KindBadge.module.css";

/** "Client work" vs "Experiment" / "Prototype" — the distinction is part of the site's honesty, so it's always visible. */
export function KindBadge({ project, className }: { project: Pick<Project, "kind">; className?: string }) {
  return (
    <span className={[styles.badge, className].filter(Boolean).join(" ")} data-kind={project.kind}>
      <span className={styles.dot} aria-hidden="true" />
      {kindLabel(project)}
    </span>
  );
}

/** Where the work stands: Ongoing, Built or In Development. Renders nothing for other statuses. */
export function StageBadge({ project }: { project: Pick<Project, "status"> }) {
  const label = stageLabel(project);
  if (!label) return null;
  return (
    <span className={styles.badge} data-stage={project.status}>
      <span className={styles.dot} aria-hidden="true" />
      <span className="sr-only">Status: </span>
      {label}
    </span>
  );
}
