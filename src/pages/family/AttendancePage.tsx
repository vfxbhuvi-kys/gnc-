import { Card } from '../../components/Card';
import { attendanceDays } from '../../data/student';
import { AttendanceTable } from '../../features/attendance/AttendanceTable';
import { AttendanceSummary } from '../../features/attendance/AttendanceSummary';
import { useLanguage } from '../../i18n/useLanguage';

export function AttendancePage() {
  const { t } = useLanguage();

  return (
    <>
      <h1>{t('attendance')}</h1>
      <AttendanceSummary days={attendanceDays} />
      <Card>
        <AttendanceTable days={attendanceDays} />
      </Card>
    </>
  );
}
