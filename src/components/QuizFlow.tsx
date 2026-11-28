import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  OPTION_LABELS,
  type OptionLabel,
  type QuestionSet,
} from '../data/questions.ts';
import type {QuizViewState} from '../types/quiz.ts';
import {toPersianDigits} from '../utils/api.ts';
import {
  clearStoredAttempt,
  saveLocalDraft,
  startLocalQuiz,
  submitLocalQuestion,
  syncLocalQuiz,
} from '../utils/quizStorage.ts';
import {ChannelLinks} from './ChannelLinks.tsx';

interface QuizFlowProps {
  onQuizStateChange: (state: QuizViewState | null) => void;
  onBackHome: () => void;
}

export const QuizFlow: React.FC<QuizFlowProps> = ({
  onQuizStateChange,
  onBackHome,
}) => {
  const [selectedSet, setSelectedSet] = useState<QuestionSet>('الف');
  const [quizState, setQuizState] = useState<QuizViewState | null>(() => syncLocalQuiz());
  const [localOption, setLocalOption] = useState<OptionLabel | null>(() => {
    const initial = syncLocalQuiz();
    return initial?.status === 'active' ? initial.question.draftOption : null;
  });
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => {
    const initial = syncLocalQuiz();
    return initial?.status === 'active'
      ? Math.max(0, Math.ceil(initial.question.remainingMs / 1000))
      : 60;
  });

  const lockSubmitRef = useRef(false);

  const applyViewState = useCallback(
    (next: QuizViewState | null) => {
      setQuizState(next);
      onQuizStateChange(next);
      if (next?.status === 'active') {
        setLocalOption(next.question.draftOption);
        setRemainingSeconds(Math.max(0, Math.ceil(next.question.remainingMs / 1000)));
      } else {
        setLocalOption(null);
      }
    },
    [onQuizStateChange],
  );

  // Sync on return from Bale/Eitaa messenger or browser focus
  useEffect(() => {
    if (!quizState || quizState.status === 'completed') return;

    const handleReturn = () => {
      if (document.visibilityState === 'visible') {
        const synced = syncLocalQuiz();
        if (synced) applyViewState(synced);
      }
    };

    window.addEventListener('focus', handleReturn);
    document.addEventListener('visibilitychange', handleReturn);
    return () => {
      window.removeEventListener('focus', handleReturn);
      document.removeEventListener('visibilitychange', handleReturn);
    };
  }, [quizState, applyViewState]);

  // Countdown tick based on persisted absolute deadline (survives refresh & theme switch)
  useEffect(() => {
    if (!quizState || quizState.status !== 'active') return;

    const deadlineAtMs = quizState.question.deadlineAtMs;

    const tick = () => {
      const msLeft = deadlineAtMs - Date.now();
      if (msLeft <= 0) {
        setRemainingSeconds(0);
        const synced = syncLocalQuiz(Date.now());
        if (synced) applyViewState(synced);
        return;
      }
      setRemainingSeconds(Math.ceil(msLeft / 1000));
    };

    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [quizState, applyViewState]);

  const handleStartSet = () => {
    const started = startLocalQuiz(selectedSet, Date.now());
    applyViewState(started);
  };

  const handleSelectOption = useCallback(
    (label: OptionLabel) => {
      if (!quizState || quizState.status !== 'active') return;
      setLocalOption(label);
      const updated = saveLocalDraft(quizState.question.index, label, Date.now());
      if (updated) {
        applyViewState(updated);
      }
    },
    [quizState, applyViewState],
  );

  const handleSubmitQuestion = useCallback(() => {
    if (!quizState || quizState.status !== 'active' || !localOption || lockSubmitRef.current) {
      return;
    }
    lockSubmitRef.current = true;
    try {
      const updated = submitLocalQuestion(
        quizState.question.index,
        localOption,
        Date.now(),
      );
      if (updated) {
        applyViewState(updated);
      }
    } finally {
      lockSubmitRef.current = false;
    }
  }, [quizState, localOption, applyViewState]);

  // Keyboard shortcuts (1-4, ArrowUp/Down, Enter)
  useEffect(() => {
    if (!quizState || quizState.status !== 'active') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key >= '1' && e.key <= '4') {
        const label = OPTION_LABELS[Number(e.key) - 1];
        if (label) {
          e.preventDefault();
          handleSelectOption(label);
        }
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const curIdx = localOption ? OPTION_LABELS.indexOf(localOption) : -1;
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const nextIdx =
          curIdx === -1
            ? delta === 1
              ? 0
              : OPTION_LABELS.length - 1
            : (curIdx + delta + OPTION_LABELS.length) % OPTION_LABELS.length;
        handleSelectOption(OPTION_LABELS[nextIdx]);
      } else if (e.key === 'Enter' && localOption) {
        if (document.activeElement?.tagName !== 'BUTTON') {
          e.preventDefault();
          handleSubmitQuestion();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quizState, localOption, handleSelectOption, handleSubmitQuestion]);

  const handleResetLocalQuiz = () => {
    clearStoredAttempt();
    applyViewState(null);
  };

  // COMPLETED RESULT SCREEN (Plain readable surface, no central submission/tracking code/ranking)
  if (quizState?.status === 'completed') {
    return (
      <section className="min-h-[calc(100vh-4rem)] bg-[#FAF6EB] dark:bg-[#06151B] py-8 sm:py-14 px-3.5 sm:px-6 transition-colors">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#0A3528]/12 dark:border-white/15 bg-white dark:bg-[#0A2226] p-5 sm:p-9 shadow-sm">
          <div className="mb-6 text-center">
            <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0E7C54]/10 dark:bg-[#D6F000]/15 text-[#0E7C54] dark:text-[#D6F000]">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white mb-2">
              نتیجه شما در این دستگاه
            </h1>
            <p className="text-sm text-[#0A3528]/75 dark:text-emerald-100/75">
              مجموعه {quizState.questionSet} · {toPersianDigits(quizState.totalQuestions)} سؤال
            </p>
          </div>

          <div className="rounded-2xl border border-[#0E7C54]/25 dark:border-[#D6F000]/35 bg-[#FAF6EB] dark:bg-[#06151B] p-5 text-center mb-5">
            <div className="text-xs sm:text-sm text-[#0A3528]/75 dark:text-emerald-200/75 mb-1">
              امتیاز کسب‌شده
            </div>
            <div className="font-display text-4xl sm:text-5xl font-black text-[#0E7C54] dark:text-[#D6F000] tabular-nums">
              {toPersianDigits(quizState.score)}{' '}
              <span className="text-lg sm:text-xl font-bold text-[#0A3528]/80 dark:text-white/80">
                از {toPersianDigits(quizState.totalQuestions)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-6">
            <div className="rounded-2xl border border-emerald-500/25 bg-[#F5FAF7] dark:bg-[#081A21] p-3.5 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-[#0E7C54] dark:text-emerald-300 text-xs sm:text-sm mb-1 font-semibold">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>درست</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white tabular-nums">
                {toPersianDigits(quizState.correctCount)}
              </div>
            </div>

            <div className="rounded-2xl border border-rose-500/25 bg-rose-50/70 dark:bg-[#081A21] p-3.5 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-rose-700 dark:text-rose-300 text-xs sm:text-sm mb-1 font-semibold">
                <XCircle className="h-4 w-4 shrink-0" />
                <span>غلط</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white tabular-nums">
                {toPersianDigits(quizState.wrongCount)}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-500/25 bg-amber-50/70 dark:bg-[#081A21] p-3.5 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-amber-700 dark:text-amber-300 text-xs sm:text-sm mb-1 font-semibold">
                <HelpCircle className="h-4 w-4 shrink-0" />
                <span>بی‌پاسخ</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white tabular-nums">
                {toPersianDigits(quizState.unansweredCount)}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onBackHome}
              className="w-full min-h-[48px] rounded-xl bg-[#0E7C54] text-white dark:bg-[#D6F000] dark:text-[#06151B] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#0b6645] dark:hover:bg-[#e5ff1a] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
              <span>بازگشت به صفحه اصلی</span>
            </button>

            <button
              type="button"
              onClick={handleResetLocalQuiz}
              className="w-full min-h-[44px] rounded-xl border border-[#0A3528]/15 dark:border-white/15 bg-transparent text-[#0A3528]/80 dark:text-emerald-100/80 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-[#0A3528]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>آزمون جدید روی این دستگاه</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ACTIVE QUESTION SCREEN (Clean plain surface behind question text, zero pattern clutter)
  if (quizState?.status === 'active') {
    const q = quizState.question;
    const isLastQuestion = q.number === q.total;
    const isFinalTenSeconds = remainingSeconds <= 10;
    const progressPercent = Math.round((q.number / q.total) * 100);

    return (
      <section className="min-h-[calc(100vh-4rem)] bg-[#FAF6EB] dark:bg-[#06151B] py-5 sm:py-10 px-3 sm:px-6 transition-colors">
        <div className="mx-auto max-w-2xl space-y-4">
          {/* Progress & Live Countdown */}
          <div className="rounded-2xl border border-[#0A3528]/12 dark:border-white/12 bg-white dark:bg-[#0A2226] p-4 sm:p-5 shadow-xs">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <div className="font-display text-base sm:text-lg font-extrabold text-[#0A3528] dark:text-white tabular-nums">
                  سؤال {toPersianDigits(q.number)} از {toPersianDigits(q.total)}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#0A3528]/70 dark:text-emerald-100/75">
                  <span>سطح {q.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{q.subject}</span>
                </div>
              </div>

              <div
                aria-live="polite"
                className={`shrink-0 rounded-xl border px-3 py-2 text-left transition-colors ${
                  isFinalTenSeconds
                    ? 'border-rose-600 bg-rose-50 text-rose-700 dark:border-[#FF5A5F] dark:bg-[#FF5A5F]/15 dark:text-[#FF8589]'
                    : 'border-[#0E7C54]/25 bg-[#FAF6EB] text-[#0E7C54] dark:border-emerald-400/25 dark:bg-[#06151B] dark:text-[#D6F000]'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-lg sm:text-xl font-black tabular-nums">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>{toPersianDigits(remainingSeconds)} ثانیه</span>
                </div>
                {isFinalTenSeconds && (
                  <div className="text-[11px] font-bold text-rose-700 dark:text-[#FF9EA1] text-center mt-0.5">
                    کمتر از ۱۰ ثانیه
                  </div>
                )}
              </div>
            </div>

            <div
              role="progressbar"
              aria-valuenow={q.number}
              aria-valuemin={1}
              aria-valuemax={q.total}
              className="h-2 w-full overflow-hidden rounded-full bg-[#EFE9D8] dark:bg-[#06151B]"
            >
              <div
                className="h-full rounded-full bg-[#0E7C54] dark:bg-[#D6F000] transition-[width] duration-300"
                style={{width: `${progressPercent}%`}}
              />
            </div>
          </div>

          {/* Question Surface (Clean & Plain for Max Legibility) */}
          <div className="rounded-3xl border border-[#0A3528]/12 dark:border-white/12 bg-white dark:bg-[#0A2226] p-4 sm:p-7 shadow-xs">
            <h2 className="text-base sm:text-lg font-normal leading-8 text-[#0A3528] dark:text-white break-words mb-6">
              {q.prompt}
            </h2>

            <div className="space-y-3" role="radiogroup" aria-label="گزینه‌های سؤال">
              {q.options.map((optText, idx) => {
                const label = OPTION_LABELS[idx];
                const isSelected = localOption === label;
                return (
                  <button
                    key={`${q.index}-${label}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(label)}
                    className={`w-full min-h-[54px] rounded-2xl border px-3.5 py-3.5 text-right transition-all flex items-start gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000] ${
                      isSelected
                        ? 'border-[#0E7C54] bg-[#0E7C54]/10 text-[#0A3528] dark:border-[#D6F000] dark:bg-[#D6F000]/15 dark:text-white'
                        : 'border-[#0A3528]/15 bg-[#FAF6EB]/65 text-[#0A3528]/90 hover:border-[#0E7C54]/50 dark:border-white/12 dark:bg-[#06151B]/75 dark:text-emerald-50/90 dark:hover:border-white/30'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${
                        isSelected
                          ? 'bg-[#0E7C54] text-white dark:bg-[#D6F000] dark:text-[#06151B]'
                          : 'bg-[#0A3528]/10 text-[#0A3528] dark:bg-white/10 dark:text-emerald-100'
                      }`}
                    >
                      {label}
                    </span>
                    <span className="text-sm sm:text-base font-normal leading-7 break-words flex-1">
                      {optText}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <button
                type="button"
                disabled={!localOption}
                onClick={handleSubmitQuestion}
                className={`w-full min-h-[52px] rounded-2xl px-6 py-3.5 font-extrabold text-sm sm:text-base transition-all ${
                  localOption
                    ? 'bg-[#0E7C54] text-white hover:bg-[#0b6645] dark:bg-[#D6F000] dark:text-[#06151B] dark:hover:bg-[#e5ff1a] active:scale-[0.99] cursor-pointer'
                    : 'bg-[#0A3528]/10 text-[#0A3528]/40 dark:bg-white/10 dark:text-white/40 cursor-not-allowed'
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-white`}
              >
                {isLastQuestion ? 'ثبت و پایان مسابقه' : 'ثبت پاسخ و سؤال بعد'}
              </button>
              <p className="mt-2.5 text-center text-[11px] sm:text-xs text-[#0A3528]/60 dark:text-emerald-100/60">
                انتخاب شما روی دستگاه ذخیره می‌شود · کلیدهای ۱ تا ۴ و Enter فعال است
              </p>
            </div>
          </div>

          {/* Direct Channel Links alongside Questions */}
          <div className="rounded-2xl border border-[#0A3528]/12 dark:border-white/10 bg-white dark:bg-[#0A2226]/90 p-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
              <span className="text-xs sm:text-sm font-semibold text-[#0A3528] dark:text-white">
                کمک گرفتن از کانال آگاه مدیا
              </span>
              <span className="text-[11px] sm:text-xs text-amber-700 dark:text-amber-200/85">
                با باز کردن کانال، زمان سؤال ادامه دارد
              </span>
            </div>
            <ChannelLinks compact />
          </div>
        </div>
      </section>
    );
  }

  // SET SELECTION SCREEN
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#FAF6EB] dark:bg-[#06151B] py-8 sm:py-14 px-3.5 sm:px-6 transition-colors">
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#0A3528]/12 dark:border-white/15 bg-white dark:bg-[#0A2226] p-5 sm:p-9 shadow-sm">
        <div className="mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-4 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#0E7C54] dark:text-emerald-200/80 hover:underline cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به صفحه اصلی</span>
          </button>

          <h1 className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white mb-2">
            انتخاب مجموعه و شروع مسابقه
          </h1>
          <p className="text-sm sm:text-base text-[#0A3528]/80 dark:text-emerald-100/80">
            هر شرکت‌کننده تنها یک مجموعه ۲۰ سؤالی را برای نوبت خود انتخاب و آغاز می‌کند.
          </p>
        </div>

        <div className="rounded-2xl border border-[#0A3528]/12 dark:border-white/12 bg-[#FAF6EB] dark:bg-[#06151B]/80 p-4 sm:p-5 space-y-3 mb-6 text-sm leading-7 text-[#0A3528]/90 dark:text-emerald-50/90">
          <div className="flex flex-wrap items-center gap-2 font-bold text-[#0E7C54] dark:text-[#D6F000]">
            <span>۲۰ سؤال</span>
            <span aria-hidden="true">·</span>
            <span>حداکثر ۶۰ ثانیه برای هر سؤال</span>
          </div>
          <p>
            با پایان مهلت، اگر گزینه‌ای در مهلت انتخاب شده باشد همان ثبت می‌شود؛ در غیر این صورت سؤال بی‌پاسخ حساب شده و به‌صورت خودکار به سؤال بعد می‌روید.
          </p>
          <p className="text-amber-700 dark:text-amber-200/90 text-xs sm:text-sm">
            توجه: هنگام پاسخ‌گویی می‌توانید به کانال آگاه مدیا سر بزنید، اما با باز کردن کانال زمان سؤال همچنان ادامه دارد.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7"
          role="radiogroup"
          aria-label="انتخاب مجموعه سؤال"
        >
          {(['الف', 'ب'] as const).map((setKey) => {
            const active = selectedSet === setKey;
            return (
              <button
                key={setKey}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedSet(setKey)}
                className={`rounded-2xl border p-5 text-right transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000] ${
                  active
                    ? 'border-[#0E7C54] bg-[#0E7C54]/10 dark:border-[#D6F000] dark:bg-[#D6F000]/12'
                    : 'border-[#0A3528]/15 bg-[#FAF6EB]/65 hover:border-[#0E7C54]/45 dark:border-white/12 dark:bg-[#06151B]/70 dark:hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display text-xl font-black text-[#0A3528] dark:text-white">
                    مجموعه «{setKey}»
                  </span>
                  <span
                    className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                      active
                        ? 'border-[#0E7C54] dark:border-[#D6F000]'
                        : 'border-[#0A3528]/30 dark:border-white/30'
                    }`}
                  >
                    {active && (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#0E7C54] dark:bg-[#D6F000]" />
                    )}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#0A3528]/75 dark:text-emerald-100/75">
                  ۲۰ سؤال مستقل (۷ آسان · ۷ متوسط · ۶ سخت)
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleStartSet}
          className="w-full min-h-[54px] rounded-2xl bg-[#0E7C54] text-white dark:bg-[#D6F000] dark:text-[#06151B] font-extrabold text-base hover:bg-[#0b6645] dark:hover:bg-[#e5ff1a] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-white"
        >
          شروع این مجموعه (مجموعه {selectedSet})
        </button>
      </div>
    </section>
  );
};
