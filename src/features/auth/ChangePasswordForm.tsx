import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { Field } from '../../components/Field';
import styles from '../../components/ui.module.css';
import { useLanguage } from '../../i18n/useLanguage';

/** Checks the two new entries match. Saving a password needs the backend. */
export function ChangePasswordForm() {
  const { t } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    if (form.get('newPassword') !== form.get('confirmPassword')) {
      toast.error(t('passwordMismatch'));
      return;
    }

    event.currentTarget.reset();
    toast(t('passwordNotSaved'));
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field
        label={t('currentPassword')}
        type="password"
        autoComplete="current-password"
        required
      />
      <Field
        label={t('newPassword')}
        type="password"
        name="newPassword"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <Field
        label={t('confirmPassword')}
        type="password"
        name="confirmPassword"
        autoComplete="new-password"
        required
      />
      <button type="submit" className={styles.button}>
        {t('changePassword')}
      </button>
    </form>
  );
}
