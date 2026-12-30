import { StudyCard, SubjectId } from '../../../types/card';

export type ExtraEntry =
  | ['n' | 't', string, string, string, string, string]
  | ['q', string, string, string, string, string, string, string, 0 | 1 | 2 | 3, string];

export const EXTRA_EXAMS = 'PSC · SSC · Rail · Bank · WBP · KP';

export const en = (
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string
): ExtraEntry => ['n', topic, title, content, points, explanation];

export const et = (
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string
): ExtraEntry => ['t', topic, title, content, points, explanation];

export const eq = (
  topic: string,
  title: string,
  question: string,
  a: string,
  b: string,
  c: string,
  d: string,
  answerIndex: 0 | 1 | 2 | 3,
  explanation: string
): ExtraEntry => ['q', topic, title, question, a, b, c, d, answerIndex, explanation];

export function buildExtraCards(subject: SubjectId, rows: ExtraEntry[]): StudyCard[] {
  return rows.map((row, idx) => {
    if (row[0] === 'q') {
      const [, topic, title, content, a, b, c, d, answerIndex, explanation] = row;
      return {
        id: idx + 1,
        subject,
        topic,
        kind: 'question',
        title,
        content,
        options: [a, b, c, d],
        answerIndex,
        explanation,
        exams: EXTRA_EXAMS,
      };
    }
    const [kindChar, topic, title, content, pointsStr, explanation] = row;
    return {
      id: idx + 1,
      subject,
      topic,
      kind: kindChar === 't' ? 'trick' : 'note',
      title,
      content,
      points: pointsStr
        .split('|')
        .map((p) => p.trim())
        .filter(Boolean),
      explanation,
      exams: EXTRA_EXAMS,
    };
  });
}
