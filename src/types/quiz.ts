import type {DifficultyLevel, OptionLabel, QuestionSet} from '../data/questions.ts';

export type ThemeMode = 'dark' | 'light';

export interface StoredAnswer {
  qIndex: number;
  questionId: number;
  draftOption: OptionLabel | null;
  selectedOption: OptionLabel | null;
  isCorrect: boolean;
  answeredAtMs: number | null;
}

export interface StoredQuizAttempt {
  attemptId: string;
  questionSet: QuestionSet;
  status: 'active' | 'completed';
  currentQIndex: number;
  currentQStartedAtMs: number;
  currentQDeadlineAtMs: number;
  startedAtMs: number;
  finishedAtMs: number | null;
  answers: StoredAnswer[];
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
}

export interface ActiveQuestionSnapshot {
  index: number;
  number: number;
  total: number;
  subject: string;
  difficulty: DifficultyLevel;
  prompt: string;
  options: [string, string, string, string];
  draftOption: OptionLabel | null;
  startedAtMs: number;
  deadlineAtMs: number;
  remainingMs: number;
}

export interface QuizActiveView {
  attemptId: string;
  status: 'active';
  questionSet: QuestionSet;
  question: ActiveQuestionSnapshot;
}

export interface QuizCompletedView {
  attemptId: string;
  status: 'completed';
  questionSet: QuestionSet;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  finishedAtMs: number;
}

export type QuizViewState = QuizActiveView | QuizCompletedView;

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  customArt?: 'gold-trophy';
  alt: string;
}
