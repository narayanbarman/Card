import { StudyCard, SubjectId } from '../../../types/card';

export type SuperNoteEntry = [
  'n' | 't',
  string, // topic
  string, // title
  string, // summary content
  string, // pipe-separated key points
  string, // exam tip / explanation
  string? // optional scratch-off golden reveal text
];

export type SuperMcqEntry = [
  'q',
  string, // topic
  string, // question title
  string, // short context / stem subtitle
  [string, string, string, string], // 4 options
  0 | 1 | 2 | 3, // answerIndex
  string, // explanation
  string? // optional scratch-off golden bonus/hint
];

export type SuperEntry = SuperNoteEntry | SuperMcqEntry;

export const SUPER_EXAMS = 'PSC · SSC · Rail · Bank · WBP · KP';

export const sn = (
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string,
  scratchSecret?: string
): SuperNoteEntry => ['n', topic, title, content, points, explanation, scratchSecret];

export const st = (
  topic: string,
  title: string,
  content: string,
  points: string,
  explanation: string,
  scratchSecret?: string
): SuperNoteEntry => ['t', topic, title, content, points, explanation, scratchSecret];

export const sq = (
  topic: string,
  title: string,
  content: string,
  options: [string, string, string, string],
  answerIndex: 0 | 1 | 2 | 3,
  explanation: string,
  scratchSecret?: string
): SuperMcqEntry => ['q', topic, title, content, options, answerIndex, explanation, scratchSecret];

export function buildSuperCards(subject: SubjectId, rows: SuperEntry[]): StudyCard[] {
  return rows.map((row, idx) => {
    if (row[0] === 'q') {
      const [, topic, title, content, options, answerIndex, explanation, scratchSecret] = row;
      return {
        id: idx + 1,
        subject,
        topic,
        kind: 'question',
        title,
        content,
        options,
        answerIndex,
        explanation,
        ...(scratchSecret ? { scratchSecret } : {}),
        exams: SUPER_EXAMS,
      };
    }
    const [kindChar, topic, title, content, pointsStr, explanation, scratchSecret] = row;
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
      ...(scratchSecret ? { scratchSecret } : {}),
      exams: SUPER_EXAMS,
    };
  });
}
