import Link from "next/link";
import styles from "./home.module.css";
import GrammarIcon, { TOPIC_LABELS, type GrammarTopic } from "../visual/GrammarIcon";
import { siteConfig } from "../../lib/siteConfig";

const TOPICS: GrammarTopic[] = ["conjunction", "compound", "prefix", "irregular", "clause"];

/** Small button you can place anywhere (for example inside your hero section). */
export function TryFreeQuizButton({ label = "Try Free Quiz" }: { label?: string }) {
  return (
    <Link href={siteConfig.routes.freeQuiz} className={styles.quizButton}>
      <span aria-hidden="true">🎯</span> {label}
    </Link>
  );
}

export function FreeQuizBand() {
  return (
    <section className={styles.band} aria-labelledby="free-quiz-title">
      <div className={styles.inner}>
        <h2 id="free-quiz-title" className={styles.h2}>
          Try a free English quiz: no login needed!
        </h2>
        <p className={styles.lead}>
          Picture questions, matching and drag &amp; drop for Grade 2 and Grade 3. Takes only 3 minutes.
        </p>
        <ul className={styles.iconRow} aria-label="Quiz topics">
          {TOPICS.map((t) => (
            <li key={t} className={styles.iconItem}>
              <GrammarIcon topic={t} size={56} />
              <span>{TOPIC_LABELS[t]}</span>
            </li>
          ))}
        </ul>
        <TryFreeQuizButton label="Start the Free Quiz" />
      </div>
    </section>
  );
}

export function WhyJoin() {
  return (
    <section className={styles.section} aria-labelledby="why-join-title">
      <div className={styles.inner}>
        <h2 id="why-join-title" className={styles.h2}>
          Why join {siteConfig.siteName}?
        </h2>
        <div className={styles.grid}>
          {siteConfig.whyJoin.map((w) => (
            <article key={w.title} className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">
                {w.icon}
              </div>
              <h3 className={styles.h3}>{w.title}</h3>
              <p className={styles.p}>{w.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const reviews = siteConfig.reviews;
  if (!reviews || reviews.length === 0) return null; // hidden until you add real reviews
  return (
    <section className={styles.sectionAlt} aria-labelledby="reviews-title">
      <div className={styles.inner}>
        <h2 id="reviews-title" className={styles.h2}>
          What students and parents say
        </h2>
        <div className={styles.grid}>
          {reviews.map((r, i) => (
            <figure key={i} className={styles.review}>
              {typeof r.stars === "number" && (
                <div className={styles.starsRow} aria-label={`${r.stars} out of 5 stars`}>
                  {"★".repeat(Math.max(0, Math.min(5, r.stars)))}
                </div>
              )}
              <blockquote className={styles.quote}>“{r.text}”</blockquote>
              <figcaption className={styles.caption}>
                {r.name}
                {r.source ? ` · ${r.source}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function BadgeList() {
  return (
    <ul className={styles.badges} aria-label="Teacher badges">
      {siteConfig.teacher.badges.map((b) => (
        <li key={b.label} className={styles.badge}>
          <span aria-hidden="true">{b.icon}</span> {b.label}
        </li>
      ))}
    </ul>
  );
}

function ProfileButtons() {
  const t = siteConfig.teacher;
  return (
    <div className={styles.profileButtons}>
      <a href={t.upwork} target="_blank" rel="noopener noreferrer" className={`${styles.pBtn} ${styles.upwork}`}>
        View my Upwork profile
      </a>
      <a href={t.fiverr} target="_blank" rel="noopener noreferrer" className={`${styles.pBtn} ${styles.fiverr}`}>
        View my Fiverr profile
      </a>
    </div>
  );
}

export function AboutTeacher() {
  const t = siteConfig.teacher;
  return (
    <section className={styles.section} aria-labelledby="teacher-title">
      <div className={styles.inner}>
        <h2 id="teacher-title" className={styles.h2}>
          About Teacher: {t.name}
        </h2>
        <div className={styles.teacher}>
          {t.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.photoUrl} alt={t.name} className={styles.avatar} loading="lazy" />
          ) : (
            <div className={styles.avatarInitial} aria-hidden="true">
              {t.name.charAt(0)}
            </div>
          )}
          <div className={styles.teacherText}>
            <h3 className={styles.h3}>{t.title}</h3>
            <p className={styles.p}>{t.bio}</p>
            <p className={styles.p}>I teach students on international platforms too. See my profiles and reviews there:</p>
            <BadgeList />
            <ProfileButtons />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className={styles.band}>
      <div className={styles.inner}>
        <h2 className={styles.h2}>Ready to start learning?</h2>
        <div className={styles.ctaRow}>
          <Link href={siteConfig.routes.register} className={styles.pBtn + " " + styles.cta}>
            Join free
          </Link>
          <TryFreeQuizButton label="Try Free Quiz" />
        </div>
      </div>
    </section>
  );
}

/** Search engines read this to understand who you are (helps Google and trust). */
export function JsonLd() {
  const t = siteConfig.teacher;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: siteConfig.siteName,
        url: siteConfig.siteUrl,
      },
      {
        "@type": "Person",
        name: t.name,
        jobTitle: t.title,
        url: siteConfig.siteUrl,
        sameAs: [t.upwork, t.fiverr],
        worksFor: { "@type": "EducationalOrganization", name: siteConfig.siteName },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** One-line way to add everything to the homepage. */
export default function HomeExtras() {
  return (
    <>
      <FreeQuizBand />
      <WhyJoin />
      <Reviews />
      <AboutTeacher />
      <FinalCta />
      <JsonLd />
    </>
  );
}
