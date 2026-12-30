export type SubjectId =
  | 'history'
  | 'geography'
  | 'polity'
  | 'west-bengal'
  | 'science'
  | 'economy'
  | 'static-gk'
  | 'math-reasoning'
  | 'english'
  | 'computer-current';

export type CardKind = 'note' | 'question' | 'trick';

export interface StudyCard {
  id: number;
  subject: SubjectId;
  topic: string;
  kind: CardKind;
  title: string;
  content: string;
  points?: string[];
  options?: string[];
  answerIndex?: number;
  explanation?: string;
  scratchSecret?: string;
  exams: string;
}

export interface SubjectMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
  color: string;
  darkColor: string;
  accentBar: string;
  headerGradient: string;
  bundleBg: string;
  bundleBorder: string;
  softBg: string;
  dotColor: string;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'history',
    label: 'ভারতের ইতিহাস',
    shortLabel: 'ইতিহাস',
    color: 'text-amber-800',
    darkColor: 'dark:text-amber-300',
    accentBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    headerGradient: 'from-amber-500 via-orange-500 to-rose-500',
    bundleBg: 'bg-amber-100/90 dark:bg-amber-950/70',
    bundleBorder: 'border-amber-300/80 dark:border-amber-700/60',
    softBg: 'bg-amber-50/90 dark:bg-amber-500/12',
    dotColor: 'bg-amber-500',
  },
  {
    id: 'geography',
    label: 'ভূগোল ও পরিবেশ',
    shortLabel: 'ভূগোল',
    color: 'text-emerald-800',
    darkColor: 'dark:text-emerald-300',
    accentBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    headerGradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    bundleBg: 'bg-emerald-100/90 dark:bg-emerald-950/70',
    bundleBorder: 'border-emerald-300/80 dark:border-emerald-700/60',
    softBg: 'bg-emerald-50/90 dark:bg-emerald-500/12',
    dotColor: 'bg-emerald-500',
  },
  {
    id: 'polity',
    label: 'ভারতীয় সংবিধান',
    shortLabel: 'সংবিধান',
    color: 'text-blue-800',
    darkColor: 'dark:text-blue-300',
    accentBar: 'bg-gradient-to-r from-blue-600 to-indigo-500',
    headerGradient: 'from-blue-600 via-indigo-500 to-violet-500',
    bundleBg: 'bg-blue-100/90 dark:bg-blue-950/70',
    bundleBorder: 'border-blue-300/80 dark:border-blue-700/60',
    softBg: 'bg-blue-50/90 dark:bg-blue-500/12',
    dotColor: 'bg-blue-500',
  },
  {
    id: 'west-bengal',
    label: 'পশ্চিমবঙ্গ বিশেষ',
    shortLabel: 'পশ্চিমবঙ্গ',
    color: 'text-rose-800',
    darkColor: 'dark:text-rose-300',
    accentBar: 'bg-gradient-to-r from-rose-500 to-pink-500',
    headerGradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
    bundleBg: 'bg-rose-100/90 dark:bg-rose-950/70',
    bundleBorder: 'border-rose-300/80 dark:border-rose-700/60',
    softBg: 'bg-rose-50/90 dark:bg-rose-500/12',
    dotColor: 'bg-rose-500',
  },
  {
    id: 'science',
    label: 'সাধারণ বিজ্ঞান',
    shortLabel: 'বিজ্ঞান',
    color: 'text-cyan-800',
    darkColor: 'dark:text-cyan-300',
    accentBar: 'bg-gradient-to-r from-cyan-500 to-sky-500',
    headerGradient: 'from-cyan-500 via-sky-500 to-blue-600',
    bundleBg: 'bg-cyan-100/90 dark:bg-cyan-950/70',
    bundleBorder: 'border-cyan-300/80 dark:border-cyan-700/60',
    softBg: 'bg-cyan-50/90 dark:bg-cyan-500/12',
    dotColor: 'bg-cyan-500',
  },
  {
    id: 'economy',
    label: 'অর্থনীতি ও ব্যাংকিং',
    shortLabel: 'অর্থনীতি',
    color: 'text-teal-800',
    darkColor: 'dark:text-teal-300',
    accentBar: 'bg-gradient-to-r from-teal-500 to-emerald-600',
    headerGradient: 'from-teal-500 via-emerald-500 to-green-500',
    bundleBg: 'bg-teal-100/90 dark:bg-teal-950/70',
    bundleBorder: 'border-teal-300/80 dark:border-teal-700/60',
    softBg: 'bg-teal-50/90 dark:bg-teal-500/12',
    dotColor: 'bg-teal-500',
  },
  {
    id: 'static-gk',
    label: 'স্ট্যাটিক জিকে ও পুরস্কার',
    shortLabel: 'স্ট্যাটিক জিকে',
    color: 'text-violet-800',
    darkColor: 'dark:text-violet-300',
    accentBar: 'bg-gradient-to-r from-violet-500 to-purple-600',
    headerGradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
    bundleBg: 'bg-violet-100/90 dark:bg-violet-950/70',
    bundleBorder: 'border-violet-300/80 dark:border-violet-700/60',
    softBg: 'bg-violet-50/90 dark:bg-violet-500/12',
    dotColor: 'bg-violet-500',
  },
  {
    id: 'math-reasoning',
    label: 'গণিত ও রিজনিং',
    shortLabel: 'গণিত/জিআই',
    color: 'text-orange-800',
    darkColor: 'dark:text-orange-300',
    accentBar: 'bg-gradient-to-r from-orange-500 to-red-500',
    headerGradient: 'from-orange-500 via-amber-500 to-yellow-500',
    bundleBg: 'bg-orange-100/90 dark:bg-orange-950/70',
    bundleBorder: 'border-orange-300/80 dark:border-orange-700/60',
    softBg: 'bg-orange-50/90 dark:bg-orange-500/12',
    dotColor: 'bg-orange-500',
  },
  {
    id: 'english',
    label: 'ইংরেজি ব্যাকরণ ও ভোকাব',
    shortLabel: 'ইংরেজি',
    color: 'text-sky-800',
    darkColor: 'dark:text-sky-300',
    accentBar: 'bg-gradient-to-r from-sky-500 to-indigo-500',
    headerGradient: 'from-sky-500 via-blue-500 to-indigo-600',
    bundleBg: 'bg-sky-100/90 dark:bg-sky-950/70',
    bundleBorder: 'border-sky-300/80 dark:border-sky-700/60',
    softBg: 'bg-sky-50/90 dark:bg-sky-500/12',
    dotColor: 'bg-sky-500',
  },
  {
    id: 'computer-current',
    label: 'কম্পিউটার ও কারেন্ট জিকে',
    shortLabel: 'কম্পিউটার',
    color: 'text-fuchsia-800',
    darkColor: 'dark:text-fuchsia-300',
    accentBar: 'bg-gradient-to-r from-fuchsia-500 to-indigo-500',
    headerGradient: 'from-fuchsia-500 via-violet-500 to-indigo-600',
    bundleBg: 'bg-fuchsia-100/90 dark:bg-fuchsia-950/70',
    bundleBorder: 'border-fuchsia-300/80 dark:border-fuchsia-700/60',
    softBg: 'bg-fuchsia-50/90 dark:bg-fuchsia-500/12',
    dotColor: 'bg-fuchsia-500',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectMeta> = SUBJECTS.reduce(
  (acc, subject) => {
    acc[subject.id] = subject;
    return acc;
  },
  {} as Record<SubjectId, SubjectMeta>
);

export function toBengaliDigits(value: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}
