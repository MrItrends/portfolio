import { SITE, mailto } from "@/lib/site";
import styles from "./Footer.module.css";

/** Closing — one big line and every way to reach out. */
export default function Footer() {
  const email = mailto();
  return (
    <footer className={styles.footer} id="contact">
      <h2 className={`display ${styles.line}`}>
        Let&rsquo;s work
        <br />
        together.
      </h2>

      <div className={styles.actions}>
        <a className={styles.primary} href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
          Book a call
        </a>
        {email && (
          <a className={styles.secondary} href={email}>
            Email me
          </a>
        )}
        <a className={styles.secondary} href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className={styles.secondary} href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </div>

      <p className={styles.copy}>
        &copy; {new Date().getFullYear()} {SITE.name}
      </p>
    </footer>
  );
}
