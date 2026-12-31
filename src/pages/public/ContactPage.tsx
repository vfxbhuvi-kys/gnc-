import { Card } from '../../components/Card';
import { officePhone } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';

const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Guru+Nanak+College';

export function ContactPage() {
  const { t } = useLanguage();

  return (
    <>
      <h1>{t('contact')}</h1>
      <Card title={t('office')}>
        <p>{officePhone}</p>
        <a href={MAP_URL} target="_blank" rel="noreferrer">
          {t('openMap')}
        </a>
      </Card>
    </>
  );
}
