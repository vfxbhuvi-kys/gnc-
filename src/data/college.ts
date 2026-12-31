import type { LocalizedText } from '../i18n/types';

// Sample content. Replace with details confirmed by the college.

export const notices: { id: string; date: string; title: LocalizedText }[] = [
  {
    id: 'exam',
    date: '2027-01-12',
    title: { en: 'Semester exams begin', ta: 'பருவத் தேர்வுகள் தொடக்கம்' },
  },
  {
    id: 'pongal',
    date: '2027-01-14',
    title: { en: 'Pongal holidays', ta: 'பொங்கல் விடுமுறை' },
  },
  {
    id: 'sports',
    date: '2027-02-05',
    title: { en: 'Annual sports day', ta: 'ஆண்டு விளையாட்டு விழா' },
  },
];

export const departments: { id: string; name: LocalizedText; phone: string }[] = [
  {
    id: 'cs',
    name: { en: 'Computer Science', ta: 'கணினி அறிவியல்' },
    phone: '044 0000 0001',
  },
  { id: 'com', name: { en: 'Commerce', ta: 'வணிகவியல்' }, phone: '044 0000 0002' },
  { id: 'math', name: { en: 'Mathematics', ta: 'கணிதம்' }, phone: '044 0000 0003' },
];

export const courses: LocalizedText[] = [
  { en: 'B.Sc Computer Science', ta: 'பி.எஸ்சி கணினி அறிவியல்' },
  { en: 'B.Com General', ta: 'பி.காம் பொது' },
  { en: 'B.Sc Mathematics', ta: 'பி.எஸ்சி கணிதம்' },
];

export const achievements: { id: string; title: LocalizedText }[] = [
  {
    id: 'rank',
    title: { en: 'University rank holders, 2026', ta: 'பல்கலைக்கழகத் தரவரிசை, 2026' },
  },
  {
    id: 'sports',
    title: { en: 'Zonal sports championship', ta: 'மண்டல விளையாட்டுச் சாம்பியன்' },
  },
];

export const galleryAlbums: { id: string; title: LocalizedText }[] = [
  { id: 'campus', title: { en: 'Campus', ta: 'வளாகம்' } },
  { id: 'cultural', title: { en: 'Cultural fest', ta: 'கலை விழா' } },
  { id: 'sports', title: { en: 'Sports day', ta: 'விளையாட்டு விழா' } },
  { id: 'convocation', title: { en: 'Convocation', ta: 'பட்டமளிப்பு விழா' } },
];

export const officePhone = '044 0000 0000';
