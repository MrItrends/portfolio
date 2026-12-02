import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import FadeImage from "./FadeImage";
import styles from "./SelectedWork.module.css";

/**
 * Selected work. An oversized heading stays pinned while the projects scroll past
 * it, staggered left and right in alternating sizes, with plenty of air between
 * them. Every card has a title, a domain and one short line. Only finished case
 * studies are shown.
 */
export default function SelectedWork() {
  const live = PROJECTS.filter((p) => !p.comingSoon);

  return (
    <section id="work" className={styles.work} aria-label="Selected work">
      <div className={styles.pinned}>
        <h2 className={`display ${styles.title}`}>Selected work</h2>
        <span className={styles.count}>{live.length} case studies</span>
      </div>

      <ul className={styles.grid}>
        {live.map((p, i) => {
          const slot = p.slot ?? { row: i + 1, side: "L" as const, size: "big" as const };
          return (
            <li
              key={p.slug}
              data-reveal={i < 2 ? undefined : ""}
              className={`${styles.item} ${styles[slot.size]} ${styles[slot.side]}`}
              style={{ gridRow: slot.row }}
            >
              <Link href={`/work/${p.slug}`} className={styles.link}>
                <div className={`${styles.media} ${styles[`media_${slot.size}`]}`}>
                  {p.image && (
                    <FadeImage
                      src={p.image}
                      alt={`${p.title} — ${p.category}`}
                      fill
                      quality={90}
                      priority={i < 2}
                      sizes={
                        slot.size === "big"
                          ? "(max-width: 900px) 100vw, 66vw"
                          : slot.size === "half"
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
          );
        })}
      </ul>
    </section>
  );
}
