import { Card } from '../../components/Card';
import { arrears } from '../../data/student';
import { useLanguage } from '../../i18n/useLanguage';

export function BacklogsPage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('arrears')}</h1>

      <Card>
        <p>{arrears.length ? arrears.map(pick).join(', ') : t('noArrears')}</p>
      </Card>
    </>
  );
}
