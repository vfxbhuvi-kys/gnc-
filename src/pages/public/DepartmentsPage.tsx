import { Card } from '../../components/Card';
import { departments } from '../../data/college';
import { useLanguage } from '../../i18n/useLanguage';

export function DepartmentsPage() {
  const { t, pick } = useLanguage();

  return (
    <>
      <h1>{t('departments')}</h1>
      {departments.map((department) => (
        <Card key={department.id} title={pick(department.name)}>
          <p>
            {t('office')}: {department.phone}
          </p>
        </Card>
      ))}
    </>
  );
}
