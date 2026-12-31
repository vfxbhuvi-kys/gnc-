import {
  Award,
  Bell,
  BookOpen,
  BookX,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Home,
  Images,
  MessageCircle,
  Phone,
  Plus,
  ShieldAlert,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { TextKey } from '../i18n/en';

export type PageLink = { page: string; label: TextKey; icon: LucideIcon };

/** Every destination has one name and one icon, used wherever it is linked. */
export const pages = {
  home: { page: 'home', label: 'home', icon: Home },
  dashboard: { page: 'dashboard', label: 'home', icon: Home },
  events: { page: 'events', label: 'events', icon: Bell },
  admissions: { page: 'admissions', label: 'admissions', icon: GraduationCap },
  departments: { page: 'departments', label: 'departments', icon: Building2 },
  gallery: { page: 'gallery', label: 'gallery', icon: Images },
  achievements: { page: 'achievements', label: 'achievements', icon: Award },
  contact: { page: 'contact', label: 'contact', icon: Phone },
  results: { page: 'results', label: 'results', icon: ClipboardList },
  attendance: { page: 'attendance', label: 'attendance', icon: CheckCircle2 },
  backlogs: { page: 'backlogs', label: 'arrears', icon: BookX },
  marks: { page: 'marks', label: 'marks', icon: BookOpen },
  timetable: { page: 'timetable', label: 'timetable', icon: CalendarDays },
  messages: { page: 'messages', label: 'messages', icon: MessageCircle },
  meeting: { page: 'meeting', label: 'meeting', icon: Users },
  complaint: { page: 'complaint', label: 'complaint', icon: ShieldAlert },
  profile: { page: 'profile', label: 'profile', icon: User },
  more: { page: 'more', label: 'more', icon: Plus },
} satisfies Record<string, PageLink>;
