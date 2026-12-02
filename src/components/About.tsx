import Image from "next/image";
import styles from "./About.module.css";

const ROLES = [
  { year: "2026", company: "Idealoft Studio", role: "UI/UX Designer" },
  { year: "2025", company: "3MTT", role: "Product Designer" },
  { year: "2022", company: "Edukoya", role: "Product Designer" },
  { year: "2021", company: "AI Planet", role: "UI/UX Designer" },
];

/** About — one statement, one paragraph, a portrait and the career timeline. */
export default function About() {
  return (
    <section id="about" className={styles.about} aria-label="About Joshua Jumbo">
      <div className={styles.portrait}>
        <Image
          src="/media/about-portrait.webp"
          alt="Joshua Jumbo"
          fill
          sizes="(max-width: 768px) 100vw, 30vw"
          className={styles.img}
        />
      </div>

      <div className={styles.copy}>
        <h2 className={`display ${styles.statement}`}>
          Understanding before interface.
        </h2>
        <p className={styles.text}>
          I frame the real problem before touching a screen. Six years across
          edtech, fintech, healthtech and AI, from a government data MVP
          presented to Nigeria&rsquo;s Vice President to healthcare platforms for
          New York clinics.
        </p>

        <ul className={styles.roles} aria-label="Experience">
          {ROLES.map((r) => (
            <li key={r.year + r.company} className={styles.role}>
              <span className={styles.year}>{r.year}</span>
              <span className={styles.company}>{r.company}</span>
              <span className={styles.title}>{r.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
