import { Card } from '../../components/Card';
import { MessageForm } from '../../components/MessageForm';
import { messages, student } from '../../data/student';
import { useLanguage } from '../../i18n/useLanguage';

export function MessagesPage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('messages')}</h1>
      <Card title={pick(student.classTeacher)}>
        {messages.map((message) => (
          <p key={message.en}>{pick(message)}</p>
        ))}
      </Card>
      <Card>
        <MessageForm label="typeMessage" confirmation="previewMessage" />
      </Card>
    </>
  );
}
