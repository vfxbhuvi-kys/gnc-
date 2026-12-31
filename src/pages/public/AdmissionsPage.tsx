import type { FormEvent } from 'react';
import { Link, Navigate } from 'react-router';
import { toast } from 'sonner';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import styles from '../../components/ui.module.css';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';

export function AdmissionsPage() {
  const { t, link } = useLanguage();
  const { user } = useAuth();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    toast(t('notSent'));
  }

  // Signed-in families have already joined.
  if (user) {
    return <Navigate to={link('dashboard')} replace />;
  }

  return (
    <>
      <h1>{t('admissions')}</h1>

      <Link to={link('departments')}>{t('allCourses')}</Link>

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
