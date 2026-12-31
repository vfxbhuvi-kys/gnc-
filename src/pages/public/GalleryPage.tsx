import { Card } from '../../components/Card';
import styles from '../../components/ui.module.css';
import { galleryAlbums } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';

export function GalleryPage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('gallery')}</h1>
      {galleryAlbums.map((album) => (
        <Card key={album.id} title={pick(album.title)}>
          <p className={styles.muted}>{t('photoPending')}</p>
        </Card>
      ))}
    </>
  );
}
