import { useEffect } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useParams } from 'react-router';
import { Toaster } from 'sonner';
import { BotFace } from '../features/assistant/BotFace';
import { useAuth } from '../features/auth/useAuth';
import { useLanguage } from '../i18n/useLanguage';
import styles from './Layout.module.css';
import { MoreSheet } from './MoreSheet';
import { pages, type PageLink } from './pages';

// Two links on each side of the round button in the middle.
const visitorMenu = [pages.home, pages.events, pages.admissions, pages.contact];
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

  function menuLink({ page, label, icon: Icon }: PageLink) {
    return (
      <NavLink key={page} to={link(page)} aria-label={t(label)} end>
        <Icon aria-hidden="true" size={24} />
      </NavLink>
    );
  }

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

      <Link
        to={link('assistant')}
        className={styles.assistant}
        aria-label={t('assistant')}
      >
        <BotFace size={56} />
      </Link>

      <nav className={styles.menu}>
        <span className={styles.highlight} />
        {menu.slice(0, 2).map(menuLink)}
        <MoreSheet />
        {menu.slice(2).map(menuLink)}
      </nav>

      <Toaster position="top-center" theme="dark" />
    </div>
  );
}
