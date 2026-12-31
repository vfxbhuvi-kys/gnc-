import type { FormEvent, ReactNode } from 'react';
import { toast } from 'sonner';
import type { TextKey } from '../i18n/en';
import { useLanguage } from '../i18n/useLanguage';
import styles from './ui.module.css';

type MessageFormProps = {
  label: TextKey;
  confirmation: TextKey;
  children?: ReactNode;
};

/** A text box with a send button. Nothing is sent until there is a backend. */
export function MessageForm({ label, confirmation, children }: MessageFormProps) {
  const { t } = useLanguage();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    toast(t(confirmation));
  }

  return (
    <form onSubmit={handleSubmit}>
      {children}
      <label className={styles.field}>
        {t(label)}
        <textarea rows={3} required />
      </label>
      <button type="submit" className={styles.button}>
        {t('send')}
      </button>
    </form>
  );
}
