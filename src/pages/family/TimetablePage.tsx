import { Card } from '../../components/Card';
import styles from '../../components/ui.module.css';
import { exams, weeklyTimetable } from '../../data/student';
import { ClassList } from '../../features/timetable/ClassList';
import { useLanguage } from '../../i18n/useLanguage';

export function TimetablePage() {
  const { t, pick, formatDate } = useLanguage();

  return (
    <>
      <h1>{t('timetable')}</h1>

      <h2>{t('thisWeek')}</h2>
      {weeklyTimetable.map(({ day, classes }) => (
        <Card key={day.en} title={pick(day)}>
          <ClassList classes={classes} />
        </Card>
      ))}

      <h2>{t('exams')}</h2>
      {exams.map((exam) => (
        <Card key={exam.date} title={pick(exam.subject)}>
          <p>{formatDate(exam.date)}</p>
          <p className={styles.muted}>
            {t('hall')} {exam.hall} · {t('seat')} {exam.seat}
          </p>
        </Card>
      ))}
    </>
  );
}
