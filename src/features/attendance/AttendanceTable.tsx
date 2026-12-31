import styles from '../../components/ui.module.css';
import { useLanguage } from '../../i18n/useLanguage';
import type { AttendanceDay } from './calculate';

export function AttendanceTable({ days }: { days: AttendanceDay[] }) {
  const { t, language } = useLanguage();
  const shortDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString(`${language}-IN`, {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>{t('date')}</th>
          {[1, 2, 3, 4, 5].map((period) => (
            <th key={period} title={`${t('period')} ${period}`}>
              {period}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {days.map((day) => (
          <tr key={day.date}>
            <td>{shortDate(day.date)}</td>
            {day.periods.map((isPresent, index) => (
              <td
                key={index}
                className={isPresent ? styles.ok : styles.bad}
                aria-label={t(isPresent ? 'present' : 'absent')}
              >
                {isPresent ? '✓' : '✗'}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
