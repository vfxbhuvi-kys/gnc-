import { Card } from '../../components/Card';
import { student } from '../../data/student';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';

export function ProfilePage() {
  const { t, pick } = useLanguage();
  const { user } = useAuth();

  return (
    <>
      <h1>{t('profile')}</h1>
      <Card title={pick(student.name)}>
        <p>
          {t('registerNumber')}: {user?.registerNumber}
        </p>
        <p>
          {t('department')}: {pick(student.department)}
        </p>
        <p>
          {t('semester')}: {student.semester}
        </p>
      </Card>
    </>
  );
}
