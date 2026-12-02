import { BUILDS } from "@/lib/builds";
import styles from "./BuiltWithAI.module.css";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Products built with AI — a quiet list; every row opens the real product. */
export default function BuiltWithAI() {
  return (
    <section id="built" className={styles.section} aria-label="Built with AI">
      <div className={styles.head}>
        <h2 className={`display ${styles.title}`}>Built with AI</h2>
        <span className={styles.count}>{BUILDS.length} products</span>
      </div>
      <p className={styles.lede}>
        None were promoted. Usage is word of mouth.
      </p>

      <ul className={styles.list}>
        {BUILDS.map((b) => (
          <li key={b.url}>
            <a
              className={styles.row}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${b.name} — ${b.short} (${host(b.url)})`}
            >
              <span className={styles.name}>{b.name}</span>
              <span className={styles.short}>{b.short}</span>
              {b.stat ? <span className={styles.stat}>{b.stat}</span> : <span />}
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
