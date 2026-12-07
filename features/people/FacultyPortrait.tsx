import { site } from '../../lib/content';
import type { Faculty } from '../../lib/content/schema';
import styles from './people.module.css';

export function FacultyPortrait({
  person,
  priority = false,
}: {
  person: Faculty;
  priority?: boolean;
}) {
  const src = site.media.portraits[person.portrait];
  const mobileSrc = src.replace(/,w_480(?=\/)/, ',w_240');
  return (
    <picture>
      <source
        media="(max-width: 600px)"
        srcSet={`${mobileSrc} 240w, ${src} 480w`}
        sizes={priority ? '11rem' : '30vw'}
      />
      <img
        className={styles.portrait}
        src={src}
        alt={`Portrait of ${person.name}`}
        width={480}
        height={640}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
      />
    </picture>
  );
}
