import NumberFlow from '@number-flow/react';
import { useEffect, useState } from 'react';
import { Hero } from '../../components/Hero';
import styles from '../../components/ui.module.css';
import { useLanguage } from '../../i18n/useLanguage';
import {
  classesNeeded,
  MINIMUM_PERCENT,
  totalAttendance,
  type AttendanceDay,
} from './calculate';

export function AttendanceSummary({ days }: { days: AttendanceDay[] }) {
  const { t } = useLanguage();
  const { present, total, percent } = totalAttendance(days);
  const isLow = percent < MINIMUM_PERCENT;
  // Starts at zero so the figure counts up when the screen opens.
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(percent));
    return () => cancelAnimationFrame(frame);
  }, [percent]);

  return (
    <Hero tone="attendance">
      <p>{t('attendance')}</p>
      <p className={styles.figure}>
        <NumberFlow value={shown} suffix="%" />
      </p>
      <div className={styles.meter} aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
        <i style={{ left: `${MINIMUM_PERCENT}%` }} />
      </div>
      <p>
        {t(isLow ? 'attendanceLow' : 'attendanceOk')} ({present}/{total})
      </p>
      {isLow && (
        <p>
          {t('classesNeeded')} {classesNeeded(present, total)}
        </p>
      )}
    </Hero>
  );
}
