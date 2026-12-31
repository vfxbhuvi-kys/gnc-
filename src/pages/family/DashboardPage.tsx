import { Card } from '../../components/Card';
import { pages } from '../../components/pages';
import { TileGrid } from '../../components/TileGrid';
import { attendanceDays, exams, student } from '../../data/student';
import { AttendanceSummary } from '../../features/attendance/AttendanceSummary';
import { ClassList } from '../../features/timetable/ClassList';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';
import local from './DashboardPage.module.css';

export function DashboardPage() {
  const { t, pick, formatDate } = useLanguage();
  const { user } = useAuth();
  const [nextExam] = exams;
  const lastShortcut = user?.role === 'parent' ? pages.meeting : pages.complaint;

  return (
    <>
      <div className={local.greeting}>
        <h1>{pick(student.name)}</h1>
        <p>{pick(student.department)}</p>
      </div>

      <AttendanceSummary days={attendanceDays} />

      <TileGrid items={[pages.marks, pages.timetable, pages.messages, lastShortcut]} />

      <Card title={t('today')}>
        <ClassList />
      </Card>

      <Card title={t('nextExam')}>
        <p>
          {formatDate(nextExam.date)}, {pick(nextExam.subject)}
        </p>
      </Card>
    </>
  );
}
