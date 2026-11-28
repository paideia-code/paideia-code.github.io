import type {Level, Question, QuestionBank} from './types';

type FollowUp = {
  id: string;
  prompt: string;
  answers: [string, string][];
  level?: Level;
  source?: string;
};

type BriefPractice = {
  id: string;
  title: string;
  revision?: number;
  bankRevision?: number;
  source: string;
  prompt: string;
  answers: [string, string][];
  followUps?: FollowUp[];
};

/** Una práctica inicial propia de cada entrada; puede ampliarse sin cambiar su identidad. */
export function createBriefQuestionBank(practice: BriefPractice): QuestionBank {
  const questionId = `${practice.id}-1`;
  const followUps: Question[] = (practice.followUps ?? []).map(item => ({
    id: `${practice.id}-${item.id}`,
    revision: 1,
    contentId: practice.id,
    topic: 'Mecanismos y decisiones',
    level: item.level ?? 'intermedio',
    skill: item.level === 'avanzado' ? 'análisis' : 'aplicación',
    prompt: item.prompt,
    options: item.answers.map(([text, explanation], index) => ({
      id: String(index),
      text,
      explanation,
    })),
    correctIds: ['0'],
    explanation: item.answers[0][1],
    source: item.source ?? practice.source,
  }));
  return {
    id: practice.id,
    revision: practice.bankRevision ?? practice.revision ?? 1,
    contentId: practice.id,
    title: practice.title,
    questions: [
      {
        id: questionId,
        revision: practice.revision ?? 1,
        contentId: practice.id,
        topic: 'Aplicación y límites',
        level: 'intermedio',
        skill: 'aplicación',
        prompt: practice.prompt,
        options: practice.answers.map(([text, explanation], index) => ({
          id: String(index),
          text,
          explanation,
        })),
        correctIds: ['0'],
        explanation: practice.answers[0][1],
        source: practice.source,
      },
      ...followUps,
    ],
    presets: [
      {
        id: 'caso-inicial',
        title: 'Caso aplicado',
        description: 'Aplica el concepto al caso presentado.',
        questionIds: [questionId],
      },
      ...(followUps.length ? [{
        id: 'mecanismos-decisiones',
        title: 'Mecanismos y decisiones',
        description: 'Contrasta garantías, fallos y alternativas.',
        questionIds: followUps.map(item => item.id),
      }] : []),
    ],
  };
}
