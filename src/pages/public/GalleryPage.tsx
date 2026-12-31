import { Card } from '../../components/Card';
import { galleryAlbums } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './GalleryPage.module.css';

export function GalleryPage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('gallery')}</h1>
      {galleryAlbums.map((album) => (
        <Card key={album.id} title={pick(album.title)}>
          <img className={styles.picture} src={album.image} alt={pick(album.title)} />
        </Card>
      ))}
    </>
  );
}
