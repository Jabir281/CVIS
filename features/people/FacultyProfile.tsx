import Link from 'next/link';
import type { Metadata } from 'next';
import { faculty, site } from '../../lib/content';
import { facultySectionTitles, type Faculty } from '../../lib/content/schema';
import { FacultyPortrait } from './FacultyPortrait';
import { FacultyPublications } from './FacultyPublications';
import styles from './people.module.css';

export function defineFacultyPage(slug: string) {
  const person = faculty.find((entry) => entry.slug === slug);
  if (!person) throw new Error(`Missing faculty content for route ${slug}`);
  const description = `${person.name} is ${person.designation} at ${site.institution} and ${person.role}. ${person.summary}`;
  const metadata: Metadata = {
    title: person.name,
    description,
    openGraph: { title: `${person.name} | CVIS Laboratory`, description, type: 'profile' },
  };
  return { metadata, Page: () => <FacultyProfile person={person} /> };
}

function FacultyProfile({ person }: { person: Faculty }) {
  return (
    <article className={styles.profile}>
      <header className={styles.profileHeader}>
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/#people">Research Leadership</Link>
              </li>
              <li aria-current="page">{person.name}</li>
            </ol>
          </nav>
          <div className={styles.profileIntro}>
            <FacultyPortrait person={person} priority />
            <div>
              <h1>{person.name}</h1>
              <p className={styles.profileRole}>
                {person.designation} <span aria-hidden="true">·</span> {person.role}
              </p>
              <p>
                {person.department}, {site.institution}
              </p>
              <address className={styles.contact}>
                <a href={`mailto:${person.contact.email}`}>{person.contact.email}</a>
                <span>
                  {person.contact.office} · Ext. {person.contact.extension}
                </span>
              </address>
              <ul className={styles.academicLinks} aria-label="Academic profiles">
                {person.academicLinks.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} referrerPolicy="no-referrer">
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>
      <div className={`container ${styles.profileBody}`}>
        <section className={styles.profileSection}>
          <h2>Biography</h2>
          {person.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        {(Object.keys(facultySectionTitles) as (keyof typeof facultySectionTitles)[]).map((key) => {
          const items = person.sections[key];
          if (!items?.length) return null;
          return (
            <section key={key} className={styles.profileSection}>
              <h2>{facultySectionTitles[key]}</h2>
              <ul className={styles.detailsList}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          );
        })}
        <FacultyPublications person={person} />
      </div>
    </article>
  );
}
