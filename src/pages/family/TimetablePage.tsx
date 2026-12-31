import { Card } from '../../components/Card';
import styles from '../../components/ui.module.css';
import { exams } from '../../data/student';
import { ClassList } from '../../features/timetable/ClassList';
import { useLanguage } from '../../i18n/useLanguage';

export function TimetablePage() {
  const { t, pick, formatDate } = useLanguage();

  return (
    <>
      <h1>{t('timetable')}</h1>

      <Card title={t('today')}>
        <ClassList />
      </Card>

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
