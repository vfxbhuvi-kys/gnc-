import { Link } from 'react-router';
import { useLanguage } from '../i18n/useLanguage';
import type { PageLink } from './pages';
import styles from './ui.module.css';

export function TileGrid({ items }: { items: PageLink[] }) {
  const { t, link } = useLanguage();

  return (
    <nav className={styles.tiles}>
      {items.map(({ page, label, icon: Icon }) => (
        <Link key={page} to={link(page)} data-page={page}>
          <Icon aria-hidden="true" size={30} />
          {t(label)}
        </Link>
      ))}
    </nav>
  );
}
