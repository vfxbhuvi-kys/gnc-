import { Link } from 'react-router';
import { Hero } from '../../components/Hero';
import { pages } from '../../components/pages';
import { TileGrid } from '../../components/TileGrid';
import styles from '../../components/ui.module.css';
import { NoticeList } from '../../features/notices/NoticeList';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';
import { VisitorHome } from './VisitorHome';

// Admissions is only for people who have not joined the college.
const familyShortcuts = [
  pages.results,
  pages.departments,
  pages.achievements,
  pages.contact,
];

export function HomePage() {
  const { t, link } = useLanguage();
  const { user } = useAuth();

  if (!user) return <VisitorHome />;

  return (
    <>
      <Hero>
        <h1>{t('welcome')}</h1>
        <p>{t('welcomeText')}</p>
        <Link to={link('dashboard')} className={styles.button}>
          {t('dashboard')}
        </Link>
      </Hero>

      <TileGrid items={familyShortcuts} />

      <h2>{t('latestNotices')}</h2>
      <NoticeList limit={2} />
      <Link to={link('events')}>{t('allNotices')}</Link>
    </>
  );
}
