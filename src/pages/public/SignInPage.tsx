import { Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router';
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
      <div className={styles.card}>
        <header className={styles.banner}>
          <nav className={styles.topBar}>
            <Link to={link('home')}>
              <img src="/logo.png" alt={t('home')} width="48" height="48" />
            </Link>
            <Link to={`/${language === 'en' ? 'ta' : 'en'}/sign-in`}>
              {t('switchLanguage')}
            </Link>
          </nav>
          <h1>{t('signIn')}</h1>
        </header>

        <div className={styles.sheet}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              name="registerNumber"
              autoComplete="username"
              aria-label={t('registerNumber')}
              placeholder={t('registerNumber')}
              required
            />
            <div className={styles.password}>
              <input
                className={styles.input}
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
            <button type="submit" className={styles.submit}>
              {t('signIn')}
            </button>
          </form>

          <p className={styles.hint}>{t('signInHint')}</p>
          <p className={styles.guest}>
            {t('guestPrompt')} <Link to={link('home')}>{t('guestLink')}</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
