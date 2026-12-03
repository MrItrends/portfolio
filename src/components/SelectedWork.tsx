import Link from "next/link";
import { PROJECTS, type Project } from "@/lib/projects";
import CardMedia from "./CardMedia";
import NomnomFeature from "./NomnomFeature";
import styles from "./SelectedWork.module.css";

/**
 * Selected work — rows of pictures that each keep their own shape. Every picture
 * in a row is scaled to the same height, so tall phone shots and wide laptop
 * shots sit side by side without cropping. Title, domain and one short line sit
 * underneath. Only finished case studies are shown.
 */
export default function SelectedWork() {
  const live = PROJECTS.filter((p) => !p.comingSoon);
  const feature = live.find((p) => p.feature);
  const rest = live.filter((p) => !p.feature);
  const rows = new Map<number, Project[]>();
  rest.forEach((p, i) => {
    const r = p.row ?? i + 1;
    rows.set(r, [...(rows.get(r) ?? []), p]);
  });

  let n = feature ? 1 : 0;
  return (
    <section id="work" className={styles.work} aria-label="Selected work">
      <div className={styles.head}>
        <h2 className={`display ${styles.title}`}>Selected work</h2>
        <span className={styles.count}>{live.length} case studies</span>
      </div>

      {feature && (
        <div className={styles.featureWrap}>
          <NomnomFeature project={feature} />
        </div>
      )}

      <div className={styles.rows}>
        {[...rows.entries()]
          .sort((a, b) => a[0] - b[0])
          .map(([row, items]) => (
            <ul key={row} className={styles.row}>
              {items.map((p) => {
                const i = n++;
                const ratio = p.ratio ?? 1.33;
                return (
                  <li
                    key={p.slug}
                    data-reveal={i < 3 ? undefined : ""}
                    className={styles.item}
                    style={{ flexGrow: ratio, ["--r" as string]: ratio }}
                  >
                    <Link href={`/work/${p.slug}`} className={styles.link}>
                      <CardMedia
                        src={p.image}
                        alt={`${p.title} — ${p.category}`}
                        video={p.video}
                        priority={i < 3}
                      />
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
          ))}
      </div>
    </section>
  );
}
