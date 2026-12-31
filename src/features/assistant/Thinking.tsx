import { useLanguage } from '../../i18n/useLanguage';
import styles from './Thinking.module.css';

const SIZE = 7;
const CENTRE = (SIZE - 1) / 2;

// Each dot lights a little later the further it is from the middle: a ripple.
const delays = Array.from({ length: SIZE * SIZE }, (_, index) => {
  const x = (index % SIZE) - CENTRE;
  const y = Math.floor(index / SIZE) - CENTRE;
  return `${Math.round(Math.hypot(x, y) * 160)}ms`;
});

/** Shown while the chat helper prepares its answer. */
export function Thinking() {
  const { t } = useLanguage();

  return (
    <p className={styles.thinking}>
      <span className={styles.dots} aria-hidden="true">
        {delays.map((delay, index) => (
          <i key={index} style={{ animationDelay: delay }} />
        ))}
      </span>
      <span className={styles.label}>{t('thinking')}</span>
    </p>
  );
}
