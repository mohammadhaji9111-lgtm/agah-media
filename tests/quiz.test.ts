import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DID_YOU_KNOW_TIPS,
  drawNextDidYouKnowTip,
} from '../src/data/didYouKnow.ts';
import {QUESTION_BANK, getQuestionsBySet} from '../src/data/questions.ts';
import type {QuizViewState} from '../src/types/quiz.ts';
import {
  QUESTION_DURATION_MS,
  TOTAL_QUESTIONS,
  saveLocalDraft,
  startLocalQuiz,
  submitLocalQuestion,
  syncLocalQuiz,
  type StorageLike,
} from '../src/utils/quizStorage.ts';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

test('بانک سؤال‌ها در هر دو مجموعه دقیقاً ۲۰ سؤال و بدون هم‌پوشانی است', () => {
  const setA = getQuestionsBySet('الف');
  const setB = getQuestionsBySet('ب');

  assert.equal(setA.length, 20);
  assert.equal(setB.length, 20);
  assert.equal(QUESTION_BANK.length, 40);

  const countLevels = (items: typeof setA) => ({
    آسان: items.filter((q) => q.سطح === 'آسان').length,
    متوسط: items.filter((q) => q.سطح === 'متوسط').length,
    سخت: items.filter((q) => q.سطح === 'سخت').length,
  });

  assert.deepEqual(countLevels(setA), {آسان: 7, متوسط: 7, سخت: 6});
  assert.deepEqual(countLevels(setB), {آسان: 7, متوسط: 7, سخت: 6});

  const idsA = new Set(setA.map((q) => q.شناسه));
  const idsB = new Set(setB.map((q) => q.شناسه));
  for (const id of idsA) {
    assert.equal(idsB.has(id), false);
  }
});

test('حداقل ۲۰ نکته مستقل آیا می‌دانستید وجود دارد و یک دور کامل بدون تکرار نمایش داده می‌شود', () => {
  assert.ok(DID_YOU_KNOW_TIPS.length >= 20);

  const storage = createMemoryStorage();
  const seenIds = new Set<number>();

  for (let i = 0; i < DID_YOU_KNOW_TIPS.length; i += 1) {
    const tip = drawNextDidYouKnowTip(storage);
    assert.equal(seenIds.has(tip.id), false);
    seenIds.add(tip.id);
  }

  assert.equal(seenIds.size, DID_YOU_KNOW_TIPS.length);
});

test('عبور خودکار بعد از ۶۰ ثانیه، حفظ زمان هنگام رفرش یا بازگشت از کانال، و ثبت سؤال آخر', () => {
  const storage = createMemoryStorage();
  const t0 = 1_700_000_000_000;

  const started = startLocalQuiz('الف', t0, storage);
  assert.equal(started.status, 'active');
  assert.equal(started.question.number, 1);

  // User picks draft option for Q1 ('د') at t0 + 15s, then refreshes at t0 + 35s
  saveLocalDraft(0, 'د', t0 + 15_000, storage);
  const refreshed = syncLocalQuiz(t0 + 35_000, storage);
  assert.ok(refreshed && refreshed.status === 'active');
  assert.equal(refreshed.question.number, 1);
  assert.equal(refreshed.question.remainingMs, 25_000);
  assert.equal(refreshed.question.draftOption, 'د');

  // At t0 + 130s (after returning from Bale/Eitaa):
  // Q1 expired at +60s (draft 'د' locked), Q2 expired at +120s (unanswered), Q3 has 50s left
  const afterTimeout = syncLocalQuiz(t0 + 130_000, storage);
  assert.ok(afterTimeout && afterTimeout.status === 'active');
  assert.equal(afterTimeout.question.number, 3);
  assert.equal(afterTimeout.question.remainingMs, 50_000);

  // Complete remaining Q3..Q20
  const setA = getQuestionsBySet('الف');
  let current: QuizViewState = afterTimeout;
  let now = t0 + 130_000;

  for (let i = 2; i < TOTAL_QUESTIONS; i += 1) {
    assert.equal(current.status, 'active');
    assert.equal(current.question.index, i);

    if (i < 10) {
      now += 4_000;
      const next = submitLocalQuestion(i, setA[i].کلید, now, storage);
      assert.ok(next);
      current = next;
    } else if (i < 19) {
      now += QUESTION_DURATION_MS + 50;
      const next = syncLocalQuiz(now, storage);
      assert.ok(next);
      current = next;
    } else {
      // Final question Q20
      now += 6_000;
      const next = submitLocalQuestion(i, setA[i].کلید, now, storage);
      assert.ok(next);
      current = next;
    }
  }

  assert.equal(current.status, 'completed');
  assert.equal(current.correctCount, 10); // Q1 (draft 'د' is correct) + Q3..Q10 (8) + Q20 (1)
  assert.equal(current.wrongCount, 0);
  assert.equal(current.unansweredCount, 10); // Q2 + Q11..Q19
  assert.equal(
    current.correctCount + current.wrongCount + current.unansweredCount,
    20,
  );
});
