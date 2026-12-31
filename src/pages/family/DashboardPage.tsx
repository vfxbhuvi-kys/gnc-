import { ArrowUpRight, Send } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '../../components/Card';
import { pages } from '../../components/pages';
import { attendanceDays, exams, student } from '../../data/student';
import {
  classesNeeded,
  MINIMUM_PERCENT,
  totalAttendance,
} from '../../features/attendance/calculate';
import { ClassList } from '../../features/timetable/ClassList';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './DashboardPage.module.css';

const shortcuts = [pages.marks, pages.timetable, pages.meeting];

export function DashboardPage() {
  const { t, pick, formatDate, link } = useLanguage();
  const { present, total, percent } = totalAttendance(attendanceDays);
  const isLow = percent < MINIMUM_PERCENT;
  const [nextExam] = exams;
  const name = pick(student.name);

  return (
    <>
      <div className={styles.greeting}>
        <h1>
          {t('greeting')}
          <br />
          <span>{name}</span>
        </h1>
        <p>{pick(student.department)}</p>
        <p>
          {t('registerNumber')}: {student.registerNumber}
        </p>
      </div>

      <div className={styles.tiles}>
        <Link to={link('attendance')} className={styles.attendance}>
          <span>{t('attendance')}</span>
          <strong>{percent}%</strong>
          <span>
            {t(isLow ? 'attendanceLow' : 'attendanceOk')} ({present}/{total})
          </span>
          {isLow && (
            <span>
              {t('classesNeeded')} {classesNeeded(present, total)}
            </span>
          )}
          <ArrowUpRight aria-hidden="true" />
        </Link>

        <div className={styles.side}>
          <Link to={link('timetable')} className={styles.exam}>
            <span>{t('nextExam')}</span>
            <strong>{pick(nextExam.subject)}</strong>
            <span>{formatDate(nextExam.date)}</span>
          </Link>
          <nav className={styles.shortcuts}>
            {shortcuts.map(({ page, label, icon: Icon }) => (
              <Link key={page} to={link(page)} aria-label={t(label)}>
                <Icon aria-hidden="true" size={22} />
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <Link to={link('messages')} className={styles.message}>
        {t('messageTeacher')}
        <Send aria-hidden="true" size={20} />
      </Link>

      <Card title={t('today')}>
        <ClassList />
      </Card>
    </>
  );
}
