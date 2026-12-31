import { Card } from '../../components/Card';
import { student } from '../../data/student';
import { ChangePasswordForm } from '../../features/auth/ChangePasswordForm';
import { useLanguage } from '../../i18n/useLanguage';

export function ProfilePage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('profile')}</h1>

      <Card title={pick(student.name)}>
        <p>
          {t('registerNumber')}: {student.registerNumber}
        </p>
        <p>
          {t('department')}: {pick(student.department)}
        </p>
        <p>
          {t('semester')}: {student.semester}
        </p>
      </Card>

      <Card title={t('changePassword')}>
        <ChangePasswordForm />
      </Card>
    </>
  );
}
