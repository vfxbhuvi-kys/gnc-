import { todaysClasses } from '../../data/student';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './ClassList.module.css';

/** Today's classes in order. */
export function ClassList() {
  const { pick } = useLanguage();

  return (
    <ol className={styles.classes}>
      {todaysClasses.map(({ startsAt, subject }) => (
        <li key={startsAt}>
          <time>{startsAt}</time>
          <span>{pick(subject)}</span>
        </li>
      ))}
    </ol>
  );
}
