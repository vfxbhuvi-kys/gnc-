import type { InputHTMLAttributes } from 'react';
import styles from './ui.module.css';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string };

export function Field({ label, ...input }: FieldProps) {
  return (
    <label className={styles.field}>
      {label}
      <input {...input} />
    </label>
  );
}
