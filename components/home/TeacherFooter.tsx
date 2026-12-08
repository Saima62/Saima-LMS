import styles from "./home.module.css";
import { siteConfig } from "../../lib/siteConfig";

/** Compact teacher block for your footer. */
export default function TeacherFooter() {
  const t = siteConfig.teacher;
  return (
    <div className={styles.footerBlock}>
      <strong className={styles.footerTitle}>About Teacher: {t.name}</strong>
      <ul className={styles.badges} aria-label="Teacher badges">
        {t.badges.map((b) => (
          <li key={b.label} className={styles.badgeSmall}>
            <span aria-hidden="true">{b.icon}</span> {b.label}
          </li>
        ))}
      </ul>
      <div className={styles.footerLinks}>
        <a href={t.upwork} target="_blank" rel="noopener noreferrer">
          Upwork profile
        </a>
        <span aria-hidden="true"> · </span>
        <a href={t.fiverr} target="_blank" rel="noopener noreferrer">
          Fiverr profile
        </a>
      </div>
    </div>
  );
}
