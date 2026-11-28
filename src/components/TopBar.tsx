import React from 'react';
import {Moon, Sun} from 'lucide-react';
import type {ThemeMode} from '../types/quiz.ts';

interface TopBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onStartQuiz: () => void;
  onGoHome: () => void;
  inSubView?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  theme,
  onToggleTheme,
  onStartQuiz,
  onGoHome,
  inSubView,
}) => {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-[#0A3528]/10 dark:border-white/10 bg-[#FAF6EB]/90 dark:bg-[#06151B]/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-8 px-3 sm:px-6 h-14 sm:h-16">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-base sm:text-xl font-black tracking-tight text-[#0A3528] dark:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000]"
        >
          آگاه مدیا
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="پیوندهای اصلی"
          className="flex items-center gap-3 sm:gap-7 text-xs sm:text-sm font-medium text-[#0A3528]/80 dark:text-emerald-50/80"
        >
          <a
            href="#prizes"
            onClick={(e) => {
              if (inSubView) {
                e.preventDefault();
                onGoHome();
                setTimeout(() => {
                  document.getElementById('prizes')?.scrollIntoView({behavior: 'smooth'});
                }, 60);
              }
            }}
            className="whitespace-nowrap shrink-0 py-2 hover:text-[#0E7C54] dark:hover:text-[#D6F000] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000]"
          >
            جوایز
          </a>
          <a
            href="#source"
            onClick={(e) => {
              if (inSubView) {
                e.preventDefault();
                onGoHome();
                setTimeout(() => {
                  document.getElementById('source')?.scrollIntoView({behavior: 'smooth'});
                }, 60);
              }
            }}
            className="whitespace-nowrap shrink-0 py-2 hover:text-[#0E7C54] dark:hover:text-[#D6F000] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000]"
          >
            منبع سؤال‌ها
          </a>
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'تغییر به حالت روز' : 'تغییر به حالت شب'}
            aria-pressed={!isDark}
            className="min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#0A3528]/15 dark:border-white/20 bg-white dark:bg-[#0A2226] text-[#0A3528] dark:text-emerald-50 hover:border-[#0E7C54] dark:hover:border-[#D6F000] transition-colors inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000]"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#D6F000] shrink-0" />
                <span>روز</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#0E7C54] shrink-0" />
                <span>شب</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onStartQuiz}
            className="hidden sm:inline-flex min-h-[40px] px-4 sm:px-5 py-2 rounded-xl bg-[#0E7C54] text-white dark:bg-[#D6F000] dark:text-[#06151B] font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 hover:bg-[#0b6645] dark:hover:bg-[#e5ff1a] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-white"
          >
            شروع مسابقه
          </button>
        </div>
      </div>
    </header>
  );
};
