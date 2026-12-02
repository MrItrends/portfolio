import { SITE, mailto } from "@/lib/site";
import HeroFilm from "./HeroFilm";
import styles from "./Hero.module.css";

/**
 * Hero — modelled on a calm, type-led product page: wordmark and quiet nav, one
 * big headline, one big pill of motion, then a single line and a link. Nothing
 * else. Plain server-rendered content, never hidden behind an animation.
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
          className={styles.pill}
          href={SITE.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a call
        </a>
      </header>

      <div className={styles.body} id="top">
        <h1 className={`display ${styles.headline}`}>
          Product designer for fintech, edtech &amp; AI.
        </h1>

        <HeroFilm />

        <div className={styles.row}>
          <h2 className={`display ${styles.sub}`}>
            Open to roles.
            <br />
            Full-time or freelance.
          </h2>
          <div className={styles.aside}>
            <p className={styles.lede}>
              Six years designing web and mobile products. Now UI/UX Designer at
              Idealoft Studio.
            </p>
            <div className={styles.links2}>
              <a href="#work">
                See selected work <span aria-hidden="true">&darr;</span>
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
      </div>
    </section>
  );
}
