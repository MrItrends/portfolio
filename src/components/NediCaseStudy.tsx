import Link from "next/link";
import Image from "next/image";
import SwapMedia from "./SwapMedia";
import { caseNumber } from "@/lib/projects";
import CaseSummary from "./CaseSummary";
import CaseFooter from "./CaseFooter";
import styles from "./CaseStudy.module.css";

/**
 * NEDI case study. Copy is the author's own, verbatim — do not rewrite.
 * Only the Role and Tools metadata are added on top of the source content.
 */
export default function NediCaseStudy() {
  return (
    <article className={styles.page}>
      <div className="container">
        <Link href="/#work" className={styles.back}>
          All work
        </Link>

        <header className={styles.header}>
          <p className={styles.kicker}>Selected Work — {caseNumber("nedi")}</p>
          <h1 className={styles.title}>
            NEDI: a national education-data platform for Nigeria
          </h1>

          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt>Role</dt>
              <dd>Product Designer — MVP</dd>
            </div>
            <div className={styles.metaItem}>
              <dt>Tools</dt>
              <dd>Figma</dd>
            </div>
          </dl>

          <CaseSummary slug="nedi" />

          <div className={styles.lead}>
            <p>
              The Nigerian Edtech portal (NEDI) is a unified, national education
              data intelligence platform that serves as the single source of
              truth for Nigeria&rsquo;s education ecosystem.
            </p>
            <p>
              The aim for NEDI-X is to allow the collection, analyzing and
              visualization of data across the entire education value chain
              (from early years to tertiary).
            </p>
          </div>
        </header>

        <figure className={styles.heroFigure} style={{ aspectRatio: "1512 / 982" }}>
          <Image
            src="/images/nedi-hero.webp"
            alt="NEDI — national education data platform"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className={styles.heroImg}
          />
        </figure>

        <section className={styles.section}>
          <h2 className={styles.h2}>Onboarding for multiple users and to save time</h2>
          <div className={styles.body}>
            <p>
              Unlike most onboarding which needed to be made quite detailed and
              sometimes &lsquo;overengineered&rsquo; NEDI was quite specific, it
              was for the Government.
            </p>
            <p>
              Designing for the government means that you don&rsquo;t have to
              struggle for data or users so all you need to do is design for most
              middle aged and older adults which entails clarity and simplicity.
            </p>
            <p>NEDI needed to capture these user type:</p>
            <ol className={styles.list}>
              <li>Government Official</li>
              <li>School Administrator</li>
              <li>Edtech Company</li>
              <li>Donor/Partner</li>
              <li>Research/Analyst</li>
              <li>EMIS/UBEC/NEDI Official</li>
            </ol>
          </div>

          <figure className={styles.figure}>
            <div className={styles.imgWrap} style={{ aspectRatio: "1512 / 982" }}>
              <SwapMedia
                poster="/images/nedi-onboarding.webp"
                video="/images/nedi-onboarding.webm"
                alt="NEDI — onboarding, choose your access path"
                delay={10000}
                sizes="(max-width: 1024px) 100vw, 1200px"
                imgClass={styles.img}
                videoClass={styles.heroVideo}
              />
            </div>
          </figure>

          <div className={styles.body}>
            <p>Which meant that we were building a dynamic system for multiple users.</p>
            <p>
              The goal was simply to ask the usertype at the start of onboarding,
              how they wanted to access NEDI and allow them choose their path
              which would then take them to their respective dashboard.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.h2}>
            The Government Official/EMIS, UBEC and NEDI Officials Dashboard
          </h2>
          <div className={styles.body}>
            <p>
              The dashboard for these officials, the core of the government, was
              clearly to show data across different parastatals.
            </p>
            <p>
              Since I had an incomplete information about the type of data to be
              shown, it prompted me to research and concluded with the following
              data:
            </p>
            <ol className={styles.list}>
              <li>Student Data</li>
              <li>Teacher Data</li>
              <li>School Registry Data</li>
              <li>Attendance Data (Student and Teacher)</li>
              <li>Test and Exam Results</li>
              <li>Infrastructure Data</li>
              <li>Finance Data</li>
              <li>Incident Reporting Data</li>
              <li>
                Other Insights that could be useful to help the Government both
                stay informed in the educational sector and also help make
                concrete decisions around it.
              </li>
            </ol>
          </div>

          <figure className={styles.figure}>
            <div className={styles.imgWrap} style={{ aspectRatio: "1512 / 982" }}>
              <Image
                src="/images/nedi-dashboard.webp"
                alt="NEDI — officials dashboard"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className={styles.img}
              />
            </div>
          </figure>
        </section>

        <section className={styles.section}>
          <h2 className={styles.h2}>AI Sandbox</h2>
          <div className={styles.body}>
            <p>
              The AI sandbox is more like a generative feature on NEDI where an
              official can go and ask questions about the educational system in
              Nigeria and based on accumulated data from edtech and since we have
              captured data from TVET, the Edtech Portal etc, the Sandbox can go
              through that data and give whatever insight needed to the official.
            </p>
          </div>

          <figure className={styles.figure}>
            <div className={styles.imgWrap} style={{ aspectRatio: "1512 / 982" }}>
              <Image
                src="/images/nedi-sandbox.webp"
                alt="NEDI — AI Sandbox"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className={styles.img}
              />
            </div>
          </figure>
        </section>

        <section className={styles.section}>
          <h2 className={styles.h2}>The Edtech Portal</h2>
          <div className={styles.body}>
            <p>
              The Edtech Portal is for every school administrator to manage their
              individual schools which helps provide data to the top level NEDI.
              In there, schools can manage partnerships, build an active community
              and even access the AI sandbox as well
            </p>
          </div>

          <figure className={styles.figure}>
            <div className={styles.imgWrap} style={{ aspectRatio: "1512 / 982" }}>
              <Image
                src="/images/nedi-portal.webp"
                alt="NEDI — the Edtech Portal"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className={styles.img}
              />
            </div>
          </figure>

          <div className={styles.body}>
            <p>
              The difference between the edtech portal accessed by schools and the
              portal accessed by edtech companies is that edtech companies
              directly see the list of schools that have onboarded on the edtech
              portal and they can decide to build a partnership with the school by
              scheduling meetings and having conversations that lead to a
              partnership close out.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.h2}>In Conclusion</h2>
          <div className={styles.body}>
            <p>
              NEDI was an MVP I designed for a client, who took it to the
              Federal Government. My role was to deliver the design, and it was
              a one-time project. I wasn&rsquo;t part of the presentation, and
              the project has not moved forward since, so there is no launch or
              usage to report.
            </p>
            <p>
              What I can stand behind is the design itself: one platform that
              works for six very different kinds of user, from government
              officials to school administrators, kept clear and simple for
              people who need answers, not complexity.
            </p>
          </div>
        </section>

        <CaseFooter slug="nedi" />
      </div>
    </article>
  );
}
