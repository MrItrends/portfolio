import Link from "next/link";
import type { Project } from "@/lib/projects";
import NomnomStage from "./NomnomStage";
import styles from "./NomnomFeature.module.css";

/** The homepage feature tile: the stage, then name, one line and a quiet link. */
export default function NomnomFeature({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className={styles.feature}>
      <NomnomStage priority />

      <div className={styles.caption}>
        <div className={styles.text}>
          <span className={styles.name}>{project.title}</span>
          <span className={styles.category}>{project.category}</span>
          {project.tagline && <p className={styles.tagline}>{project.tagline}</p>}
        </div>
        <span className={styles.cta}>
          Read case study <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
