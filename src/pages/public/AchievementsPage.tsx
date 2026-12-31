import { Card } from '../../components/Card';
import { achievements } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';

export function AchievementsPage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('achievements')}</h1>
      {achievements.map((achievement) => (
        <Card key={achievement.id}>
          <p>{pick(achievement.title)}</p>
        </Card>
      ))}
    </>
  );
}
