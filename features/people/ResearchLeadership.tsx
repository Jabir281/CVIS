import Link from 'next/link';
import { faculty } from '../../lib/content';
import { FacultyPortrait } from './FacultyPortrait';
import styles from './people.module.css';

export function ResearchLeadership() {
  return (
    <section id="people" aria-labelledby="leadership-heading" className="section">
      <div className="container">
        <div className="section-heading">
          <h2 id="leadership-heading">Research Leadership</h2>
        </div>
        <div className={styles.leaders}>
          {faculty.map((person) => {
            const href = `/people/${person.slug}`;
            return (
              <article key={person.slug} className={styles.leader}>
                <Link className={styles.portraitLink} href={href}>
                  <FacultyPortrait person={person} />
                </Link>
                <div className={styles.leaderCopy}>
                  <h3>
                    <Link href={href}>{person.name}</Link>
                  </h3>
                  <p className={styles.credentials}>
                    {person.designation} <span aria-hidden="true">·</span> {person.role}
                  </p>
                  <p className={styles.summary}>{person.summary}</p>
                  <Link
                    className={styles.profileLink}
                    href={href}
                    aria-label={`View Profile for ${person.name}`}
                  >
                    View Profile <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
