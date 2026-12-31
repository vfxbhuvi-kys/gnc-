import { useEffect } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useParams } from 'react-router';
import { Toaster } from 'sonner';
import { useAuth } from '../features/auth/useAuth';
import { useLanguage } from '../i18n/useLanguage';
import styles from './Layout.module.css';
import { MoreSheet } from './MoreSheet';
import { pages } from './pages';

const visitorMenu = [pages.home, pages.events, pages.admissions];
const familyMenu = [pages.dashboard, pages.attendance, pages.marks, pages.messages];

export function Layout() {
  const { language, t, link } = useLanguage();
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();
  const params = useParams();
  const otherLanguage = language === 'en' ? 'ta' : 'en';
  const menu = user ? familyMenu : visitorMenu;

  useEffect(() => {
    document.documentElement.lang = language;
    window.scrollTo(0, 0);
  }, [language, pathname]);

  // An address without a known language, such as /events, gets the English one.
  if (params.language !== language) {
    return <Navigate to={`/en${pathname}`} replace />;
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <Link to={link(user ? 'dashboard' : 'home')} className={styles.brand}>
          <img src="/logo.png" alt="" width="36" height="36" />
          {t('collegeName')}
        </Link>
        <Link to={pathname.replace(`/${language}`, `/${otherLanguage}`)}>
          {t('switchLanguage')}
        </Link>
        {user ? (
          <button type="button" className={styles.textButton} onClick={signOut}>
            {t('signOut')}
          </button>
        ) : (
          <Link to={link('sign-in')}>{t('signIn')}</Link>
        )}
      </header>

      <main className={styles.main}>
        <Outlet />
        <p className={styles.sample}>{t('sampleNotice')}</p>
      </main>

      <nav className={styles.menu}>
        {menu.map(({ page, label, icon: Icon }) => (
          <NavLink key={label} to={link(page)} end>
            <Icon aria-hidden="true" size={22} />
            {t(label)}
          </NavLink>
        ))}
        <MoreSheet />
      </nav>

      <Toaster position="top-center" theme="light" />
    </div>
  );
}
