import type { LocalizedText } from '../../i18n/types';

export type Subject = {
  code: string;
  name: LocalizedText;
  credits: number;
  gradePoint: number;
  internal: number;
  model: number;
  unit: number;
  semester: number;
};

type Weighted = { credits: number; points: number };

function creditAverage(items: Weighted[]) {
  const credits = items.reduce((sum, item) => sum + item.credits, 0);
  const points = items.reduce((sum, item) => sum + item.points * item.credits, 0);
  return credits === 0 ? 0 : points / credits;
}

export function semesterGpa(subjects: Subject[]) {
  return creditAverage(
    subjects.map(({ credits, gradePoint }) => ({ credits, points: gradePoint })),
  );
}

export function cumulativeGpa(semesters: { gpa: number; credits: number }[]) {
  return creditAverage(semesters.map(({ credits, gpa }) => ({ credits, points: gpa })));
}
