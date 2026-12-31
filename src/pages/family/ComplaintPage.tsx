import { Card } from '../../components/Card';
import { MessageForm } from '../../components/MessageForm';
import { useLanguage } from '../../i18n/useLanguage';

export function ComplaintPage() {
  const { t } = useLanguage();

  return (
    <>
      <h1>{t('complaint')}</h1>
      <Card>
        <MessageForm label="yourComplaint" confirmation="notSent">
          <p>{t('complaintText')}</p>
        </MessageForm>
      </Card>
    </>
  );
}
