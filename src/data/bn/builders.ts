import { StudyCard, SubjectId } from '../../types/card';

/**
 * Compact tuple formats used to author 1,000 rich, detailed Bengali cards cleanly.
 * Note tuple: [topic, title, summary, pointsPipeSeparated, explanation, exams]
 * Question tuple: [topic, title, question, optA, optB, optC, optD, answerIndex, explanation, exams]
 * Trick tuple: [topic, title, summary, pointsPipeSeparated, explanation, exams]
 */
export type NoteSeed = [
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string,
  exams?: string
];

export type QuestionSeed = [
  topic: string,
  title: string,
  question: string,
  optA: string,
  optB: string,
  optC: string,
  optD: string,
  answerIndex: 0 | 1 | 2 | 3,
  explanation: string,
  exams?: string
];

export type SeedEntry =
  | { k: 'n'; d: NoteSeed }
  | { k: 't'; d: NoteSeed }
  | { k: 'q'; d: QuestionSeed };

export const n = (
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string,
  exams = 'WBCS · PSC · WBP · KP · Rail · SSC'
): SeedEntry => ({ k: 'n', d: [topic, title, content, points, explanation, exams] });

export const t = (
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string,
  exams = 'WBCS · WBP · KP · Rail · SSC'
): SeedEntry => ({ k: 't', d: [topic, title, content, points, explanation, exams] });

export const q = (
  topic: string,
  title: string,
  question: string,
  optA: string,
  optB: string,
  optC: string,
  optD: string,
  answerIndex: 0 | 1 | 2 | 3,
  explanation: string,
  exams = 'WBP · KP · PSC · Rail · SSC'
): SeedEntry => ({
  k: 'q',
  d: [topic, title, question, optA, optB, optC, optD, answerIndex, explanation, exams],
});

export function buildCards(
  subject: SubjectId,
  startId: number,
  entries: SeedEntry[]
): StudyCard[] {
  return entries.map((entry, idx) => {
    const id = startId + idx;
    if (entry.k === 'q') {
      const [topic, title, question, a, b, c, d, answerIndex, explanation, exams] = entry.d;
      return {
        id,
        subject,
        topic,
        kind: 'question',
        title,
        content: question,
        options: [a, b, c, d],
        answerIndex,
        explanation,
        exams: exams ?? 'WBCS · PSC · WBP · KP · Rail · SSC',
      };
    }
    const [topic, title, content, pointsStr, explanation, exams] = entry.d;
    return {
      id,
      subject,
      topic,
      kind: entry.k === 't' ? 'trick' : 'note',
      title,
      content,
      points: pointsStr
        .split('|')
        .map((p) => p.trim())
        .filter(Boolean),
      explanation,
      exams: exams ?? 'WBCS · PSC · WBP · KP · Rail · SSC',
    };
  });
}
