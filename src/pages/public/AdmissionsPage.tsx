import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import styles from '../../components/ui.module.css';
import { courses } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';

export function AdmissionsPage() {
  const { t, pick } = useLanguage();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    toast(t('notSent'));
  }

  return (
    <>
      <h1>{t('admissions')}</h1>

      <Card title={t('courses')}>
        <ul>
          {courses.map((course) => (
            <li key={course.en}>{pick(course)}</li>
          ))}
        </ul>
      </Card>

      <Card title={t('enquiry')}>
        <form onSubmit={handleSubmit}>
          <Field label={t('yourName')} autoComplete="name" required />
          <Field
            label={t('mobile')}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            title={t('mobileError')}
            required
          />
          <Field label={t('question')} required />
          <button type="submit" className={styles.button}>
            {t('send')}
          </button>
        </form>
      </Card>
    </>
  );
}
