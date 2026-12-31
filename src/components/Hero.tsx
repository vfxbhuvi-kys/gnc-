import type { ReactNode } from 'react';
import styles from './ui.module.css';

/** The one solid block at the top of a screen. */
type HeroProps = { tone?: 'attendance'; children: ReactNode };

export function Hero({ tone, children }: HeroProps) {
  return (
    <section className={styles.hero} data-tone={tone}>
      {children}
    </section>
  );
}
