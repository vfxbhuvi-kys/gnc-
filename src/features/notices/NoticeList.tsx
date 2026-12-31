import { Card } from '../../components/Card';
import styles from '../../components/ui.module.css';
import { notices } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';

export function NoticeList({ limit }: { limit?: number }) {
  const { pick, formatDate } = useLanguage();

  return (
    <ul className={styles.list}>
      {notices.slice(0, limit).map((notice) => (
        <li key={notice.id}>
          <Card>
            <p className={styles.muted}>{formatDate(notice.date)}</p>
            <p>{pick(notice.title)}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
