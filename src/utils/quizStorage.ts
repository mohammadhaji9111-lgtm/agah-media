import {
  getQuestionsBySet,
  type OptionLabel,
  type QuestionSet,
} from '../data/questions.ts';
import type {QuizViewState, StoredQuizAttempt} from '../types/quiz.ts';

export const QUESTION_DURATION_MS = 60_000;
export const TOTAL_QUESTIONS = 20;
const QUIZ_STORAGE_KEY = 'agah_static_quiz_attempt_v1';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getSafeStorage(customStorage?: StorageLike | null): StorageLike | null {
  if (customStorage !== undefined) return customStorage;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function generateLocalId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function saveAttempt(attempt: StoredQuizAttempt, storage: StorageLike | null): void {
  if (!storage) return;
  try {
    storage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(attempt));
  } catch {
    // Ignore quota errors
  }
}

export function loadStoredAttempt(customStorage?: StorageLike | null): StoredQuizAttempt | null {
  const storage = getSafeStorage(customStorage);
  if (!storage) return null;
  try {
    const raw = storage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredQuizAttempt;
    if (
      !parsed ||
      typeof parsed.attemptId !== 'string' ||
      (parsed.questionSet !== 'الف' && parsed.questionSet !== 'ب') ||
      !Array.isArray(parsed.answers) ||
      parsed.answers.length !== TOTAL_QUESTIONS
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearStoredAttempt(customStorage?: StorageLike | null): void {
  const storage = getSafeStorage(customStorage);
  if (!storage) return;
  try {
    storage.removeItem(QUIZ_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

function finalizeScores(attempt: StoredQuizAttempt, finishedAtMs: number): StoredQuizAttempt {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  for (const ans of attempt.answers) {
    if (ans.selectedOption === null) {
      unansweredCount += 1;
    } else if (ans.isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  return {
    ...attempt,
    status: 'completed',
    finishedAtMs,
    correctCount,
    wrongCount,
    unansweredCount,
    score: correctCount,
  };
}

export function reconcileAttempt(
  attempt: StoredQuizAttempt,
  nowMs = Date.now(),
): StoredQuizAttempt {
  if (attempt.status === 'completed') {
    return attempt;
  }

  const questions = getQuestionsBySet(attempt.questionSet);
  const nextAttempt: StoredQuizAttempt = {
    ...attempt,
    answers: attempt.answers.map((a) => ({...a})),
  };

  while (nextAttempt.status === 'active' && nowMs >= nextAttempt.currentQDeadlineAtMs) {
    const idx = nextAttempt.currentQIndex;
    const bankQ = questions[idx];
    const ans = nextAttempt.answers[idx];
    const draft = ans.draftOption;

    ans.selectedOption = draft;
    ans.isCorrect = draft !== null && draft === bankQ.کلید;
    ans.answeredAtMs = nextAttempt.currentQDeadlineAtMs;

    if (idx >= TOTAL_QUESTIONS - 1) {
      return finalizeScores(nextAttempt, nextAttempt.currentQDeadlineAtMs);
    }

    nextAttempt.currentQIndex = idx + 1;
    nextAttempt.currentQStartedAtMs = nextAttempt.currentQDeadlineAtMs;
    nextAttempt.currentQDeadlineAtMs =
      nextAttempt.currentQStartedAtMs + QUESTION_DURATION_MS;
  }

  return nextAttempt;
}

export function toQuizViewState(
  attempt: StoredQuizAttempt,
  nowMs = Date.now(),
): QuizViewState {
  if (attempt.status === 'completed') {
    return {
      attemptId: attempt.attemptId,
      status: 'completed',
      questionSet: attempt.questionSet,
      totalQuestions: TOTAL_QUESTIONS,
      correctCount: attempt.correctCount,
      wrongCount: attempt.wrongCount,
      unansweredCount: attempt.unansweredCount,
      score: attempt.score,
      finishedAtMs: attempt.finishedAtMs ?? nowMs,
    };
  }

  const questions = getQuestionsBySet(attempt.questionSet);
  const currentQ = questions[attempt.currentQIndex];
  const currentAnswer = attempt.answers[attempt.currentQIndex];

  return {
    attemptId: attempt.attemptId,
    status: 'active',
    questionSet: attempt.questionSet,
    question: {
      index: attempt.currentQIndex,
      number: attempt.currentQIndex + 1,
      total: TOTAL_QUESTIONS,
      subject: currentQ.موضوع,
      difficulty: currentQ.سطح,
      prompt: currentQ.سؤال,
      options: currentQ.گزینه‌ها,
      draftOption: currentAnswer.draftOption,
      startedAtMs: attempt.currentQStartedAtMs,
      deadlineAtMs: attempt.currentQDeadlineAtMs,
      remainingMs: Math.max(0, attempt.currentQDeadlineAtMs - nowMs),
    },
  };
}

export function startLocalQuiz(
  questionSet: QuestionSet,
  nowMs = Date.now(),
  customStorage?: StorageLike | null,
): QuizViewState {
  const storage = getSafeStorage(customStorage);
  const existing = loadStoredAttempt(storage);
  if (existing) {
    const reconciled = reconcileAttempt(existing, nowMs);
    saveAttempt(reconciled, storage);
    return toQuizViewState(reconciled, nowMs);
  }

  const questions = getQuestionsBySet(questionSet);
  const fresh: StoredQuizAttempt = {
    attemptId: generateLocalId(),
    questionSet,
    status: 'active',
    currentQIndex: 0,
    currentQStartedAtMs: nowMs,
    currentQDeadlineAtMs: nowMs + QUESTION_DURATION_MS,
    startedAtMs: nowMs,
    finishedAtMs: null,
    answers: questions.map((q, idx) => ({
      qIndex: idx,
      questionId: q.شناسه,
      draftOption: null,
      selectedOption: null,
      isCorrect: false,
      answeredAtMs: null,
    })),
    correctCount: 0,
    wrongCount: 0,
    unansweredCount: 0,
    score: 0,
  };

  saveAttempt(fresh, storage);
  return toQuizViewState(fresh, nowMs);
}

export function syncLocalQuiz(
  nowMs = Date.now(),
  customStorage?: StorageLike | null,
): QuizViewState | null {
  const storage = getSafeStorage(customStorage);
  const existing = loadStoredAttempt(storage);
  if (!existing) return null;

  const reconciled = reconcileAttempt(existing, nowMs);
  saveAttempt(reconciled, storage);
  return toQuizViewState(reconciled, nowMs);
}

export function saveLocalDraft(
  qIndex: number,
  optionLabel: OptionLabel,
  nowMs = Date.now(),
  customStorage?: StorageLike | null,
): QuizViewState | null {
  const storage = getSafeStorage(customStorage);
  const existing = loadStoredAttempt(storage);
  if (!existing) return null;

  const reconciled = reconcileAttempt(existing, nowMs);
  if (reconciled.status === 'active' && reconciled.currentQIndex === qIndex) {
    reconciled.answers[qIndex] = {
      ...reconciled.answers[qIndex],
      draftOption: optionLabel,
    };
  }

  saveAttempt(reconciled, storage);
  return toQuizViewState(reconciled, nowMs);
}

export function submitLocalQuestion(
  qIndex: number,
  optionLabel?: OptionLabel,
  nowMs = Date.now(),
  customStorage?: StorageLike | null,
): QuizViewState | null {
  const storage = getSafeStorage(customStorage);
  const existing = loadStoredAttempt(storage);
  if (!existing) return null;

  let reconciled = reconcileAttempt(existing, nowMs);
  if (reconciled.status === 'completed' || reconciled.currentQIndex !== qIndex) {
    saveAttempt(reconciled, storage);
    return toQuizViewState(reconciled, nowMs);
  }

  const chosen = optionLabel ?? reconciled.answers[qIndex].draftOption;
  if (!chosen) {
    saveAttempt(reconciled, storage);
    return toQuizViewState(reconciled, nowMs);
  }

  const questions = getQuestionsBySet(reconciled.questionSet);
  const bankQ = questions[qIndex];

  reconciled.answers[qIndex] = {
    ...reconciled.answers[qIndex],
    draftOption: chosen,
    selectedOption: chosen,
    isCorrect: chosen === bankQ.کلید,
    answeredAtMs: nowMs,
  };

  if (qIndex >= TOTAL_QUESTIONS - 1) {
    reconciled = finalizeScores(reconciled, nowMs);
  } else {
    reconciled.currentQIndex = qIndex + 1;
    reconciled.currentQStartedAtMs = nowMs;
    reconciled.currentQDeadlineAtMs = nowMs + QUESTION_DURATION_MS;
  }

  saveAttempt(reconciled, storage);
  return toQuizViewState(reconciled, nowMs);
}
