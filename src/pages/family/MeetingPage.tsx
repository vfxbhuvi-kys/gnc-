import { Card } from '../../components/Card';
import { meeting, student } from '../../data/student';
import { useLanguage } from '../../i18n/useLanguage';

export function MeetingPage() {
  const { t, pick, formatDate } = useLanguage();

  return (
    <>
      <h1>{t('meeting')}</h1>
      <Card title={formatDate(meeting.date)}>
        <p>
          {t('time')}: {meeting.time}
        </p>
        <p>
          {t('venue')}: {pick(meeting.venue)}
        </p>
        <p>
          {t('classTeacher')}: {pick(student.classTeacher)}
        </p>
      </Card>
    </>
  );
}
