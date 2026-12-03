import { SITE, mailto } from "@/lib/site";
import HeroHeadline from "./HeroHeadline";
import HeroStrip from "./HeroStrip";
import styles from "./Hero.module.css";

/**
 * Hero — a name, one headline that cycles through the fields I work in, one line
 * and three links. The scan below it carries the rest. Plain server-rendered
 * content, never hidden behind an animation.
 */
export default function Hero() {
  const email = mailto();

  return (
    <section className={styles.hero} aria-label="Introduction">
      <header className={styles.nav}>
        <a href="#top" className={styles.wordmark}>
          Joshua Jumbo
        </a>
        <nav className={styles.links} aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#built">Built with AI</a>
          <a href="#about">About</a>
          <a href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </nav>
        <a
          className={styles.cta}
          href={SITE.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a call
        </a>
      </header>

      <div className={styles.body} id="top">
        <p className={`mono ${styles.status}`}>
          <span className={styles.dot} aria-hidden="true" />
          Open to roles · full-time or freelance
        </p>

        <HeroHeadline />

        <div className={styles.row}>
          <p className={styles.lede}>
            Six years designing web and mobile products. Now UI/UX Designer at
            Idealoft Studio.
          </p>
          <div className={styles.links2}>
            <a href="#work">
              See selected work <span aria-hidden="true">↓</span>
            </a>
            <a href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
              Resume <span aria-hidden="true">↗</span>
            </a>
            {email && (
              <a href={email}>
                Send an email <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <HeroStrip />
    </section>
  );
}
