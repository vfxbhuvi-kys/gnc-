import { Bell, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { pages } from '../../components/pages';
import { notices } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './VisitorHome.module.css';

const circles = [
  pages.admissions,
  pages.results,
  pages.departments,
  pages.achievements,
  pages.gallery,
  pages.contact,
];

/** The home page before signing in. The search narrows the circles and the list. */
export function VisitorHome() {
  const { t, pick, link, formatDate } = useLanguage();
  const [search, setSearch] = useState('');

  const matches = (text: string) => text.toLowerCase().includes(search.toLowerCase());
  const foundCircles = circles.filter(({ label }) => matches(t(label)));
  const foundNotices = notices.filter((notice) => matches(pick(notice.title)));

  return (
    <>
      <section className={styles.panel}>
        <label className={styles.search}>
          <Search aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('search')}
            aria-label={t('search')}
          />
        </label>

        <h1>
          <span>{t('exploreLead')}</span> {t('exploreTitle')}
        </h1>

        <nav className={styles.circles}>
          {foundCircles.map(({ page, label, icon: Icon }) => (
            <Link key={page} to={link(page)}>
              <span>
                <Icon aria-hidden="true" />
              </span>
              {t(label)}
            </Link>
          ))}
        </nav>
      </section>

      <h2>{t('latestNotices')}</h2>
      <ul className={styles.notices}>
        {foundNotices.map((notice) => (
          <li key={notice.id}>
            <Link to={link('events')}>
              <span>
                <Bell aria-hidden="true" />
              </span>
              <strong>{pick(notice.title)}</strong>
              <time dateTime={notice.date}>{formatDate(notice.date)}</time>
            </Link>
          </li>
        ))}
      </ul>

      {!foundCircles.length && !foundNotices.length && <p>{t('noMatch')}</p>}
    </>
  );
}
