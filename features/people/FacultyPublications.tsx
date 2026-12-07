import type { Faculty } from '../../lib/content/schema';
import styles from './people.module.css';

export function FacultyPublications({ person }: { person: Faculty }) {
  const { items, latestTen } = person.publications;
  const years = [...new Set(items.map((paper) => paper.year))];

  return (
    <section className={styles.profileSection} aria-labelledby="faculty-publications">
      <h2 id="faculty-publications">Research publications</h2>
      <p className="note">
        {latestTen
          ? '10 most recent verified entries from this Google Scholar profile, including preprints where listed.'
          : items.length
            ? 'Selected verified entries from this Google Scholar profile.'
            : 'Visit Google Scholar for the publication list.'}
      </p>
      {years.map((year) => (
        <div key={year} className={styles.publicationYear}>
          <h3>
            <time dateTime={String(year)}>{year}</time>
          </h3>
          <ul className={styles.publications}>
            {items
              .filter((paper) => paper.year === year)
              .map((paper) => (
                <li key={paper.url}>
                  <a href={paper.url} referrerPolicy="no-referrer">
                    {paper.title} <span aria-hidden="true">↗</span>
                  </a>
                  <p>{paper.authors}</p>
                  <p>
                    <cite>{paper.venue}</cite>
                  </p>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <a className="button" href={person.scholarUrl} referrerPolicy="no-referrer">
        Research More
      </a>
    </section>
  );
}
