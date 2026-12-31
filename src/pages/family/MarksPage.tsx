import { Card } from '../../components/Card';
import { arrears, pastSemesters, student, subjects } from '../../data/student';
import { cumulativeGpa, semesterGpa } from '../../features/marks/gpa';
import { SubjectCard } from '../../features/marks/SubjectCard';
import { useLanguage } from '../../i18n/useLanguage';

export function MarksPage() {
  const { t, pick } = useLanguage();
  const credits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
  const current = { gpa: semesterGpa(subjects), credits };
  const cgpa = cumulativeGpa([...pastSemesters, current]);

  return (
    <>
      <h1>{t('marks')}</h1>

      <Card>
        <h2>
          {t('cgpa')}: {cgpa.toFixed(2)}
        </h2>
        <p>
          {t('semester')} {student.semester} · {t('gpa')} {current.gpa.toFixed(2)}
        </p>
        <p>
          {t('arrears')}: {arrears.length ? arrears.map(pick).join(', ') : t('none')}
        </p>
      </Card>

      {subjects.map((subject) => (
        <SubjectCard key={subject.code} subject={subject} />
      ))}
    </>
  );
}
