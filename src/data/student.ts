import type { AttendanceDay } from '../features/attendance/calculate';
import type { Subject } from '../features/marks/gpa';
import type { LocalizedText } from '../i18n/types';

// Sample records for one student.

export const student = {
  name: { en: 'Priya Ramesh', ta: 'பிரியா ரமேஷ்' },
  registerNumber: '2513141033100',
  department: { en: 'B.Sc Computer Science', ta: 'பி.எஸ்சி கணினி அறிவியல்' },
  classTeacher: { en: 'Mrs. Kavitha', ta: 'திருமதி கவிதா' },
  semester: 4,
};

export const attendanceDays: AttendanceDay[] = [
  { date: '2026-12-01', periods: [true, true, true, true, true] },
  { date: '2026-12-02', periods: [true, true, false, true, true] },
  { date: '2026-12-03', periods: [false, false, false, true, true] },
  { date: '2026-12-04', periods: [true, true, true, true, false] },
  { date: '2026-12-07', periods: [false, false, false, false, false] },
  { date: '2026-12-08', periods: [true, true, true, true, true] },
];

export const subjects: Subject[] = [
  {
    code: 'CS401',
    name: { en: 'Data Structures', ta: 'தரவு கட்டமைப்புகள்' },
    credits: 4,
    gradePoint: 9,
    internal: 40,
    model: 64,
    unit: 38,
    semester: 72,
  },
  {
    code: 'CS402',
    name: { en: 'Database Systems', ta: 'தரவுத்தள அமைப்புகள்' },
    credits: 4,
    gradePoint: 7,
    internal: 33,
    model: 52,
    unit: 30,
    semester: 58,
  },
  {
    code: 'CS403',
    name: { en: 'Operating Systems', ta: 'இயக்கு அமைப்புகள்' },
    credits: 3,
    gradePoint: 8,
    internal: 37,
    model: 61,
    unit: 34,
    semester: 66,
  },
];

export const pastSemesters = [
  { semester: 1, gpa: 7.8, credits: 20 },
  { semester: 2, gpa: 8.1, credits: 22 },
  { semester: 3, gpa: 7.6, credits: 21 },
];

export const arrears: LocalizedText[] = [];

export const todaysClasses: { startsAt: string; subject: LocalizedText }[] = [
  { startsAt: '09:00', subject: { en: 'Data Structures', ta: 'தரவு கட்டமைப்புகள்' } },
  { startsAt: '10:00', subject: { en: 'Database Systems', ta: 'தரவுத்தள அமைப்புகள்' } },
  { startsAt: '11:15', subject: { en: 'Operating Systems', ta: 'இயக்கு அமைப்புகள்' } },
  { startsAt: '12:15', subject: { en: 'Tamil', ta: 'தமிழ்' } },
  { startsAt: '14:00', subject: { en: 'Library', ta: 'நூலகம்' } },
];

// Start times of the five periods, the same every day.
const periods = ['09:00', '10:00', '11:15', '12:15', '14:00'];

const [ds, db, os] = subjects.map((subject) => subject.name);
const tamil = { en: 'Tamil', ta: 'தமிழ்' };
const english = { en: 'English', ta: 'ஆங்கிலம்' };
const lab = { en: 'Computer lab', ta: 'கணினி ஆய்வகம்' };
const library = { en: 'Library', ta: 'நூலகம்' };

function classesFor(names: LocalizedText[]) {
  return names.map((subject, index) => ({ startsAt: periods[index], subject }));
}

export const weeklyTimetable = [
  {
    day: { en: 'Monday', ta: 'திங்கள்' },
    classes: classesFor([db, ds, english, os, lab]),
  },
  {
    day: { en: 'Tuesday', ta: 'செவ்வாய்' },
    classes: classesFor([os, tamil, ds, db, library]),
  },
  {
    day: { en: 'Wednesday', ta: 'புதன்' },
    classes: classesFor([ds, os, db, lab, lab]),
  },
  {
    day: { en: 'Thursday', ta: 'வியாழன்' },
    classes: classesFor([english, db, os, ds, tamil]),
  },
  { day: { en: 'Friday', ta: 'வெள்ளி' }, classes: todaysClasses },
];

export const exams = [
  { date: '2027-01-12', subject: subjects[0].name, hall: 'B-204', seat: '17' },
  { date: '2027-01-15', subject: subjects[1].name, hall: 'B-204', seat: '17' },
  { date: '2027-01-19', subject: subjects[2].name, hall: 'A-101', seat: '17' },
];

export const meeting = {
  date: '2027-01-23',
  time: '13:00 – 15:00',
  venue: { en: 'Seminar hall', ta: 'கருத்தரங்கக் கூடம்' },
};

export const messages = [
  {
    en: 'Please check this month’s attendance.',
    ta: 'இந்த மாத வருகையைப் பார்க்கவும்.',
  },
  {
    en: 'Submit your lab record by Friday.',
    ta: 'ஆய்வகப் பதிவேட்டை வெள்ளிக்கிழமைக்குள் ஒப்படைக்கவும்.',
  },
];
