import { useState, type FormEvent } from 'react';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import styles from '../../components/ui.module.css';
import { findResult } from '../../features/results/findResult';
import { semesterGpa } from '../../features/marks/gpa';
import { SubjectCard } from '../../features/marks/SubjectCard';
import { useLanguage } from '../../i18n/useLanguage';

export function ResultsPage() {
  const { t, pick } = useLanguage();
  const [searched, setSearched] = useState('');
  const result = findResult(searched);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSearched(String(form.get('registerNumber')));
  }

  return (
    <>
      <h1>{t('results')}</h1>

      <Card>
        <form onSubmit={handleSubmit}>
          <Field
            label={t('registerNumber')}
            name="registerNumber"
            inputMode="numeric"
            required
          />
          <button type="submit" className={styles.button}>
            {t('showResult')}
          </button>
        </form>
      </Card>

      {searched && !result && <p role="alert">{t('noResult')}</p>}

      {result && (
        <>
          <Card title={pick(result.name)}>
            <p>
              {t('semester')} {result.semester} · {t('gpa')}{' '}
              {semesterGpa(result.subjects).toFixed(2)}
            </p>
          </Card>
          {result.subjects.map((subject) => (
            <SubjectCard key={subject.code} subject={subject} />
          ))}
        </>
      )}
    </>
  );
}
