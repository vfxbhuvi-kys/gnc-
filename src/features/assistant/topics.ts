import type { LocalizedText } from '../../i18n/types';

export type Topic = {
  // The page the answer is about.
  page: string;
  needsSignIn?: boolean;
  keywords: string[];
  answer: LocalizedText;
};

// The first matching topic wins, so the more specific ones come first.
export const topics: Topic[] = [
  {
    page: 'profile',
    needsSignIn: true,
    keywords: ['password', 'profile', 'கடவுச்சொல்', 'சுயவிவரம்'],
    answer: {
      en: 'Your details and Change password are on the Profile page.',
      ta: 'உங்கள் விவரங்களும் கடவுச்சொல் மாற்றமும் சுயவிவரப் பக்கத்தில் உள்ளன.',
    },
  },
  {
    page: 'backlogs',
    needsSignIn: true,
    keywords: ['backlog', 'arrear', 'நிலுவை'],
    answer: {
      en: 'Subjects still to be cleared are listed on the Backlogs page.',
      ta: 'இன்னும் தேர்ச்சி பெற வேண்டிய பாடங்கள் நிலுவைப் பாடங்கள் பக்கத்தில் உள்ளன.',
    },
  },
  {
    page: 'results',
    keywords: ['result', 'முடிவு'],
    answer: {
      en: 'Open Results and enter the register number. No sign-in is needed.',
      ta: 'தேர்வு முடிவுகள் பக்கத்தில் பதிவு எண்ணை உள்ளிடவும். உள்நுழையத் தேவையில்லை.',
    },
  },
  {
    page: 'attendance',
    needsSignIn: true,
    keywords: ['attendance', 'absent', 'வருகை'],
    answer: {
      en: 'The Attendance page shows your percentage and each period.',
      ta: 'வருகைப் பக்கத்தில் சதவீதமும் ஒவ்வொரு பாடவேளையும் தெரியும்.',
    },
  },
  {
    page: 'marks',
    needsSignIn: true,
    keywords: ['mark', 'gpa', 'மதிப்பெண்'],
    answer: {
      en: 'Internal, model, unit test and semester marks are on the Marks page.',
      ta: 'அகமதிப்பீடு, மாதிரி, அலகு, பருவத் தேர்வு மதிப்பெண்கள் மதிப்பெண் பக்கத்தில் உள்ளன.',
    },
  },
  {
    page: 'timetable',
    needsSignIn: true,
    keywords: ['timetable', 'time table', 'class time', 'exam', 'அட்டவணை', 'தேர்வு'],
    answer: {
      en: 'The Timetable page has this week’s classes and the exam dates.',
      ta: 'கால அட்டவணைப் பக்கத்தில் இந்த வார வகுப்புகளும் தேர்வு தேதிகளும் உள்ளன.',
    },
  },
  {
    page: 'meeting',
    needsSignIn: true,
    keywords: ['meeting', 'கூட்டம்'],
    answer: {
      en: 'The next parent-teacher meeting is on the Meeting page.',
      ta: 'அடுத்த பெற்றோர்-ஆசிரியர் கூட்ட விவரம் கூட்டப் பக்கத்தில் உள்ளது.',
    },
  },
  {
    page: 'complaint',
    needsSignIn: true,
    keywords: ['complaint', 'problem', 'புகார்'],
    answer: {
      en: 'You can write to the complaint officer on the Private complaint page.',
      ta: 'தனிப்பட்ட புகார் பக்கத்தில் புகார் அலுவலருக்கு எழுதலாம்.',
    },
  },
  {
    page: 'messages',
    needsSignIn: true,
    keywords: ['message', 'teacher', 'செய்தி', 'ஆசிரியர்'],
    answer: {
      en: 'Write to your class teacher on the Messages page.',
      ta: 'செய்திகள் பக்கத்தில் வகுப்பு ஆசிரியருக்கு எழுதலாம்.',
    },
  },
  {
    page: 'admissions',
    keywords: ['admission', 'apply', 'join', 'சேர்க்கை'],
    answer: {
      en: 'New students can send an enquiry on the Admissions page before signing in.',
      ta: 'புதிய மாணவர்கள் உள்நுழையாமல் சேர்க்கைப் பக்கத்தில் விசாரிக்கலாம்.',
    },
  },
  {
    page: 'departments',
    keywords: ['course', 'department', 'பாடப்பிரிவு', 'துறை'],
    answer: {
      en: 'All UG and PG courses are on the Departments page.',
      ta: 'அனைத்து UG, PG பாடப்பிரிவுகளும் துறைகள் பக்கத்தில் உள்ளன.',
    },
  },
  {
    page: 'events',
    keywords: ['event', 'holiday', 'notice', 'நிகழ்வு', 'விடுமுறை', 'அறிவிப்பு'],
    answer: {
      en: 'Holidays, events and notices are on the Events page.',
      ta: 'விடுமுறைகளும் அறிவிப்புகளும் நிகழ்வுகள் பக்கத்தில் உள்ளன.',
    },
  },
  {
    page: 'contact',
    keywords: ['contact', 'phone', 'office', 'address', 'தொடர்பு', 'அலுவலகம்'],
    answer: {
      en: 'The office number and map are on the Contact us page.',
      ta: 'அலுவலக எண்ணும் வரைபடமும் தொடர்புப் பக்கத்தில் உள்ளன.',
    },
  },
];

export function findTopic(question: string) {
  const text = question.toLowerCase();
  return topics.find((topic) => topic.keywords.some((word) => text.includes(word)));
}
