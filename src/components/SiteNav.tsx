import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "./SiteNav.module.css";

/** The site header for inner pages — the same wordmark, links and Book a call as the homepage. */
export default function SiteNav() {
  return (
    <header className={styles.nav}>
      <Link href="/" className={styles.wordmark}>
        Joshua Jumbo
      </Link>
      <nav className={styles.links} aria-label="Primary">
        <Link href="/#work">Work</Link>
        <Link href="/#built">Built with AI</Link>
        <Link href="/#about">About</Link>
        <a href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </nav>
      <a className={styles.cta} href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
        Book a call
      </a>
    </header>
  );
}
