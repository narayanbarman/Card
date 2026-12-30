import { StudyCard, SubjectId } from '../../../types/card';

/**
 * Compact MCQ tuple for building high-standard Bengali practice questions.
 * [topic, title, question, optA, optB, optC, optD, answerIndex, explanation]
 * Uses neutral exam labels with no specific difficulty or exam-tier badge.
 */
export type McqTuple = [
  topic: string,
  title: string,
  question: string,
  optA: string,
  optB: string,
  optC: string,
  optD: string,
  answerIndex: 0 | 1 | 2 | 3,
  explanation: string
];

export const NEUTRAL_EXAMS = 'PSC · SSC · Rail · Bank · WBP · KP';

export function buildMcqCards(subject: SubjectId, rows: McqTuple[]): StudyCard[] {
  return rows.map((row, idx) => {
    const [topic, title, question, a, b, c, d, answerIndex, explanation] = row;
    return {
      id: idx + 1,
      subject,
      topic,
      kind: 'question',
      title,
      content: question,
      options: [a, b, c, d],
      answerIndex,
      explanation,
      exams: NEUTRAL_EXAMS,
    };
  });
}
