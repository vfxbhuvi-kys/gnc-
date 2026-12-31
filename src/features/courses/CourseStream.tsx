import type { Stream } from '../../data/courses';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './CourseStream.module.css';

export function CourseStream({ name, timing, courses }: Stream) {
  const { pick } = useLanguage();

  return (
    <section>
      <header className={styles.header}>
        <h3>{pick(name)}</h3>
        <p>{pick(timing)}</p>
      </header>
      <ul className={styles.courses}>
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </section>
  );
}
