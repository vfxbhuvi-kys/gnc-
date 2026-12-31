import { Card } from '../../components/Card';
import styles from '../../components/ui.module.css';
import { useLanguage } from '../../i18n/useLanguage';
import type { Subject } from './gpa';

export function SubjectCard({ subject }: { subject: Subject }) {
  const { t, pick } = useLanguage();
  const scores = [
    { label: t('internal'), score: subject.internal, outOf: 50 },
    { label: t('model'), score: subject.model, outOf: 100 },
    { label: t('unit'), score: subject.unit, outOf: 50 },
    { label: t('semesterExam'), score: subject.semester, outOf: 100 },
  ];

  return (
    <Card title={pick(subject.name)}>
      <table className={styles.table}>
        <tbody>
          {scores.map(({ label, score, outOf }) => (
            <tr key={label}>
              <td>{label}</td>
              <td>
                {score} / {outOf}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
