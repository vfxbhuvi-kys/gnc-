import { student, subjects } from '../../data/student';

/** Looks up the sample student. The backend will search all students. */
export function findResult(registerNumber: string) {
  if (registerNumber.trim() !== student.registerNumber) {
    return null;
  }

  return { name: student.name, semester: student.semester, subjects };
}
