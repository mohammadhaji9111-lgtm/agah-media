import React from 'react';
import {X} from 'lucide-react';
import type {DidYouKnowTip} from '../data/didYouKnow.ts';

interface DidYouKnowCardProps {
  tip: DidYouKnowTip;
  onDismiss: () => void;
}

export const DidYouKnowCard: React.FC<DidYouKnowCardProps> = ({tip, onDismiss}) => {
  return (
    <aside
      aria-label="آیا می‌دانستید؟"
      className="mx-auto max-w-2xl rounded-2xl border border-[#0E7C54]/20 dark:border-white/15 bg-white/90 dark:bg-[#0A2226]/90 backdrop-blur-md p-4 sm:p-5 shadow-sm dark:shadow-black/25 text-right transition-colors"
    >
      <div className="flex items-start gap-3.5">
        {/* Custom Linear SVG Illustration */}
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0E7C54]/20 dark:border-[#D6F000]/25 bg-[#FAF6EB] dark:bg-[#06151B] text-[#0E7C54] dark:text-[#D6F000]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18h6" />
            <path d="M10 21h4" />
            <path d="M12 2a7 7 0 0 0-4.9 12c.9.9 1.4 2 1.6 3h6.6c.2-1 .7-2.1 1.6-3A7 7 0 0 0 12 2z" />
            <path d="M12 7v3" />
            <circle cx="12" cy="12.5" r="0.6" fill="currentColor" />
          </svg>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <h2 className="font-display font-extrabold text-[#0E7C54] dark:text-[#D6F000]">
                آیا می‌دانستید؟
              </h2>
              <span aria-hidden="true" className="text-[#0A3528]/35 dark:text-white/30">
                ·
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-[#0A3528]/70 dark:text-emerald-100/70">
                {tip.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="بستن نکته"
              className="min-h-[36px] min-w-[36px] -mt-1 -ml-1 flex items-center justify-center rounded-lg text-[#0A3528]/60 dark:text-emerald-100/65 hover:text-[#0A3528] dark:hover:text-white hover:bg-[#0A3528]/5 dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs sm:text-sm leading-6 sm:leading-7 text-[#0A3528] dark:text-emerald-50/90">
            {tip.text}
          </p>
        </div>
      </div>
    </aside>
  );
};
