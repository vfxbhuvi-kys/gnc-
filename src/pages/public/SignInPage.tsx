import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import styles from '../../components/ui.module.css';
import { OTP_LENGTH, OtpField } from '../../features/auth/OtpField';
import { useAuth, type Role } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';

export function SignInPage() {
  const { t, link } = useLanguage();
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (otp.length < OTP_LENGTH) {
      toast.error(t('otpError'));
      return;
    }
    const form = new FormData(event.currentTarget);
    toast.dismiss();
    signIn({
      role: form.get('role') as Role,
      registerNumber: String(form.get('registerNumber')).toUpperCase(),
    });
    navigate(link('dashboard'));
  }

  return (
    <>
      <h1>{t('signIn')}</h1>
      <Card>
        <form onSubmit={handleSubmit}>
          <label className={styles.field}>
            {t('iAm')}
            <select name="role">
              <option value="parent">{t('parent')}</option>
              <option value="student">{t('student')}</option>
            </select>
          </label>
          <Field
            label={t('mobile')}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            title={t('mobileError')}
            required
          />
          <Field label={t('registerNumber')} name="registerNumber" required />
          <OtpField label={t('otp')} value={otp} onChange={setOtp} />
          <button type="submit" className={styles.button}>
            {t('signIn')}
          </button>
          <p className={styles.muted}>{t('signInHint')}</p>
        </form>
      </Card>
    </>
  );
}
