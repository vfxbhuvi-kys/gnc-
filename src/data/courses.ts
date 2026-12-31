import type { LocalizedText } from '../i18n/types';

// Course lists as supplied by the college team. Course names stay in English.

export type Stream = {
  id: string;
  name: LocalizedText;
  timing: LocalizedText;
  courses: string[];
};

const aided = {
  en: 'Government Aided Stream (GAS)',
  ta: 'அரசு உதவி பெறும் பிரிவு (GAS)',
};
const selfFinancing1 = {
  en: 'Self-Financing Stream I (SFS-I)',
  ta: 'சுயநிதிப் பிரிவு I (SFS-I)',
};
const selfFinancing2 = {
  en: 'Self-Financing Stream II (SFS-II)',
  ta: 'சுயநிதிப் பிரிவு II (SFS-II)',
};

const morning = { en: '8.00 am to 1.00 pm', ta: 'காலை 8.00 – மதியம் 1.00' };
const afternoon = { en: '1.10 pm to 6.10 pm', ta: 'மதியம் 1.10 – மாலை 6.10' };

export const ugStreams: Stream[] = [
  {
    id: 'ug-gas',
    name: aided,
    timing: morning,
    courses: [
      'B.A. (Economics)',
      'B.A. (Defence and Strategic Studies)',
      'B.Sc. (Mathematics)',
      'B.Sc. (Physics)',
      'B.Sc. (Chemistry)',
      'B.Sc. (Plant Biology and Plant Biotechnology)',
      'B.Sc. (Advanced Zoology and Biotechnology)',
      'B.Com. (General)',
      'B.Com. (Corporate Secretaryship)',
    ],
  },
  {
    id: 'ug-sfs1',
    name: selfFinancing1,
    timing: morning,
    courses: [
      'B.A. (English)',
      'B.A. (Sociology)',
      'B.A. (Defence and Strategic Studies)',
      'B.A. (Political Science)',
      'B.Sc. (Visual Communication)',
      'B.Sc. (Biotechnology)',
      'B.Sc. (Information Technology)',
      'B.Sc. (Data Analytics)',
      'B.Com. (General)',
      'B.Com. (Corporate Secretaryship)',
      'B.Com. (Information System Management)',
      'B.Com. (Computer Applications)',
      'B.Com. (Professional Accounting)',
    ],
  },
  {
    id: 'ug-sfs2',
    name: selfFinancing2,
    timing: afternoon,
    courses: [
      'BBA (Bachelor of Business Administration)',
      'BBA (Bachelor of Business Administration) – Retail Management',
      'BCA (Bachelor of Computer Applications)',
      'B.Sc. (Computer Science)',
      'B.Com. (General)',
      'B.Com. (Corporate Secretaryship)',
      'B.Com. (Accounting and Finance)',
      'B.Com. (Honours)',
      'B.Com. (Bank Management)',
      'B.Com. (Marketing Management)',
      'B.Sc. Computer Science with Artificial Intelligence',
    ],
  },
];

export const pgStreams: Stream[] = [
  {
    id: 'pg-gas',
    name: aided,
    timing: morning,
    courses: ['M.A. (Economics)', 'M.Sc. (Chemistry)', 'M.Com. (General)'],
  },
  {
    id: 'pg-sfs1',
    name: selfFinancing1,
    timing: morning,
    courses: [
      'M.Sc. Computer Science with Artificial Intelligence',
      'M.A. (Defence and Strategic Studies)',
      'M.S.W. (Master of Social Work)',
      'M.Sc. (Zoology)',
    ],
  },
];
