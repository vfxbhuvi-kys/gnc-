import { NoticeList } from '../../features/notices/NoticeList';
import { useLanguage } from '../../i18n/useLanguage';

export function EventsPage() {
  const { t } = useLanguage();

  return (
    <>
      <h1>{t('events')}</h1>
      <NoticeList />
    </>
  );
}
