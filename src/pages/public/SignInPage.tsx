import { Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router';
import { Mascot } from '../../features/auth/Mascot';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './SignInPage.module.css';

export function SignInPage() {
  const { language, t, link } = useLanguage();
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const params = useParams();
  const [showPassword, setShowPassword] = useState(false);

  if (params.language !== language) {
    return <Navigate to={`/en${pathname}`} replace />;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    signIn({
      registerNumber: String(form.get('registerNumber')).toUpperCase(),
    });
    navigate(link('dashboard'));
  }

  return (
    <main className={styles.screen} lang={language}>
      <nav className={styles.topBar}>
        <Link to={link('home')}>
          <img src="/logo.png" alt={t('home')} width="48" height="48" />
        </Link>
        <Link to={`/${language === 'en' ? 'ta' : 'en'}/sign-in`}>
          {t('switchLanguage')}
        </Link>
      </nav>
      <Mascot />

      <div className={styles.sheet}>
        <h1>{t('signIn')}</h1>
        <form onSubmit={handleSubmit}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <UserRound aria-hidden="true" />
              <input
                name="registerNumber"
                autoComplete="username"
                aria-label={t('registerNumber')}
                placeholder={t('registerNumber')}
                required
              />
            </div>
            <div className={styles.field}>
              <LockKeyhole aria-hidden="true" />
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                aria-label={t('password')}
                placeholder={t('password')}
                required
              />
              <button
                type="button"
                aria-label={t('showPassword')}
                aria-pressed={showPassword}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className={styles.actions}>
            <Link to={link('contact')}>{t('forgotPassword')}</Link>
            <button type="submit" className={styles.submit}>
              {t('signIn')}
            </button>
          </div>
        </form>

        <p className={styles.hint}>{t('signInHint')}</p>
        <p className={styles.guest}>
          {t('guestPrompt')} <Link to={link('home')}>{t('guestLink')}</Link>
        </p>
      </div>
    </main>
  );
}
