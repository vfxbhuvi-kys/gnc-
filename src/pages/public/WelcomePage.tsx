import { Link, Navigate, useLocation, useParams } from 'react-router';
import { pages } from '../../components/pages';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './WelcomePage.module.css';

const features = [pages.attendance, pages.marks, pages.messages];

export function WelcomePage() {
  const { language, t, link } = useLanguage();
  const { user } = useAuth();
  const { pathname } = useLocation();
  const params = useParams();

  if (params.language !== language) {
    return <Navigate to={`/en${pathname}`} replace />;
  }

  return (
    <main className={styles.screen} lang={language}>
      <div className={styles.intro}>
        <header className={styles.header}>
          <span>{t('collegeName')}</span>
          <Link to={language === 'en' ? '/ta' : '/en'}>{t('switchLanguage')}</Link>
        </header>
        <img
          className={styles.logo}
          src="/logo.png"
          alt={t('collegeName')}
          width="112"
          height="112"
        />
        <h1>{t('startTitle')}</h1>
      </div>

      <ul className={styles.features}>
        {features.map(({ page, label, icon: Icon }) => (
          <li key={page} data-page={page}>
            <Icon aria-hidden="true" size={20} />
            {t(label)}
          </li>
        ))}
      </ul>

      <div className={styles.actions}>
        <Link to={link(user ? 'dashboard' : 'home')} className={styles.start}>
          {t('getStarted')}
        </Link>
        {!user && <Link to={link('sign-in')}>{t('signIn')}</Link>}
      </div>
    </main>
  );
}
