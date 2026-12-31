import { Card } from '../../components/Card';
import { MessageForm } from '../../components/MessageForm';
import { messages, student } from '../../data/student';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';

export function MessagesPage() {
  const { t, pick } = useLanguage();
  const { user } = useAuth();
  // Parents and students have separate threads.
  const latest = messages[user?.role ?? 'student'];

  return (
    <>
      <h1>{t('messages')}</h1>
      <Card title={pick(student.classTeacher)}>
        <p>{pick(latest)}</p>
      </Card>
      <Card>
        <MessageForm label="typeMessage" confirmation="previewMessage" />
      </Card>
    </>
  );
}
