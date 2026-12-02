import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import FadeImage from "./FadeImage";
import styles from "./SelectedWork.module.css";

/**
 * Selected work — a tight grid of equal cards. Each card is its own little scene:
 * a backdrop in the project's colours with the mockup inset in it. Title, domain
 * and one short line sit underneath. Only finished case studies are shown.
 */
export default function SelectedWork() {
  const live = PROJECTS.filter((p) => !p.comingSoon);

  return (
    <section id="work" className={styles.work} aria-label="Selected work">
      <div className={styles.head}>
        <h2 className={`display ${styles.title}`}>Selected work</h2>
        <span className={styles.count}>{live.length} case studies</span>
      </div>

      <ul className={styles.grid}>
        {live.map((p, i) => (
          <li
            key={p.slug}
            data-reveal={i < 3 ? undefined : ""}
            className={`${styles.item} ${p.wide ? styles.wide : ""}`}
          >
            <Link href={`/work/${p.slug}`} className={styles.link}>
              <div className={styles.media}>
                {p.image && (
                  <FadeImage
                    src={p.image}
                    alt={`${p.title} — ${p.category}`}
                    fill
                    quality={90}
                    priority={i < 3}
                    sizes={
                      p.wide
                        ? "(max-width: 900px) 100vw, 50vw"
                        : "(max-width: 900px) 100vw, 33vw"
                    }
                    className={styles.img}
                  />
                )}
              </div>
              <div className={styles.caption}>
                <div className={styles.titleRow}>
                  <span className={styles.name}>{p.title}</span>
                  <span className={styles.category}>{p.category}</span>
                </div>
                {p.tagline && <p className={styles.tagline}>{p.tagline}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
