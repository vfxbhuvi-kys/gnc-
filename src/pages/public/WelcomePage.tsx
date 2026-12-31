import { MousePointer2 } from 'lucide-react';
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
      <header className={styles.header}>
        <img src="/logo.png" alt={t('collegeName')} width="72" height="72" />
        <Link to={language === 'en' ? '/ta' : '/en'}>{t('switchLanguage')}</Link>
      </header>

      <div className={styles.stage}>
        <ul className={styles.cards}>
          {features.map(({ page, label, icon: Icon }) => (
            <li key={page} data-page={page}>
              <span>{t(label)}</span>
              <Icon aria-hidden="true" strokeWidth={1.5} />
            </li>
          ))}
        </ul>
        <p className={styles.badge} aria-hidden="true">
          <MousePointer2 size={20} />
          <span>GNC</span>
        </p>
      </div>

      <div className={styles.intro}>
        <h1>{t('startTitle')}</h1>
        <p>{t('startText')}</p>
      </div>

      <div className={styles.actions}>
        <Link to={link(user ? 'dashboard' : 'home')} className={styles.start}>
          {t('getStarted')}
        </Link>
        {!user && <Link to={link('sign-in')}>{t('signIn')}</Link>}
      </div>
    </main>
  );
}
