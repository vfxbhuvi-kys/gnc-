import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../i18n/useLanguage';
import type { PageLink } from './pages';
import styles from './ui.module.css';

export function LinkList({ items }: { items: PageLink[] }) {
  const { t, link } = useLanguage();

  return (
    <ul className={`${styles.list} ${styles.linkList}`}>
      {items.map(({ page, label, icon: Icon }) => (
        <li key={page}>
          <Link to={link(page)}>
            <Icon aria-hidden="true" size={22} />
            {t(label)}
            <ChevronRight aria-hidden="true" size={20} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
