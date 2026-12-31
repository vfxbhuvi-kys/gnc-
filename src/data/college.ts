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

// Drawings stand in until the college gives its own photos.
export const galleryAlbums: { id: string; title: LocalizedText; image: string }[] = [
  { id: 'campus', title: { en: 'Campus', ta: 'வளாகம்' }, image: '/gallery/campus.jpg' },
  {
    id: 'cultural',
    title: { en: 'Cultural fest', ta: 'கலை விழா' },
    image: '/gallery/cultural.svg',
  },
  {
    id: 'sports',
    title: { en: 'Sports day', ta: 'விளையாட்டு விழா' },
    image: '/gallery/sports.svg',
  },
  {
    id: 'convocation',
    title: { en: 'Convocation', ta: 'பட்டமளிப்பு விழா' },
    image: '/gallery/convocation.svg',
  },
];

export const officePhone = '044 0000 0000';
