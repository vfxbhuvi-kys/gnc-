import { pgStreams, ugStreams } from '../../data/courses';
import { CourseStream } from '../../features/courses/CourseStream';
import { useLanguage } from '../../i18n/useLanguage';

export function DepartmentsPage() {
  const { t } = useLanguage();

  return (
    <>
      <h1>{t('departments')}</h1>

      <h2>{t('ugCourses')}</h2>
      {ugStreams.map((stream) => (
        <CourseStream key={stream.id} {...stream} />
      ))}

      <h2>{t('pgCourses')}</h2>
      {pgStreams.map((stream) => (
        <CourseStream key={stream.id} {...stream} />
      ))}
    </>
  );
}
