import { todaysClasses } from '../../data/student';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './ClassList.module.css';

/** A day's classes in order. Shows today's unless given another day's. */
export function ClassList({ classes = todaysClasses }) {
  const { pick } = useLanguage();

  return (
    <ol className={styles.classes}>
      {classes.map(({ startsAt, subject }) => (
        <li key={startsAt}>
          <time>{startsAt}</time>
          <span>{pick(subject)}</span>
        </li>
      ))}
    </ol>
  );
}
