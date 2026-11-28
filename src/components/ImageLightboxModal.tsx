import React, {useEffect} from 'react';
import {X} from 'lucide-react';
import type {LightboxPayload} from '../types/quiz.ts';
import {GoldTrophyArt} from './GoldTrophyArt.tsx';

interface ImageLightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({item, onClose}) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#0E7C54]/25 dark:border-[#D6F000]/35 bg-[#FFFFFF] dark:bg-[#0A1F27] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#0A3528]/10 dark:border-white/10 px-4 sm:px-6 py-3.5">
          <div className="min-w-0 text-right">
            <h3 className="font-display text-base sm:text-xl font-black text-[#0A3528] dark:text-white truncate">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-xs sm:text-sm font-semibold text-[#0E7C54] dark:text-[#D6F000] mt-0.5">
                {item.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#0A3528]/15 dark:border-white/15 bg-[#FAF6EB] dark:bg-[#06151B] text-[#0A3528] dark:text-white hover:bg-[#0E7C54] hover:text-white dark:hover:bg-[#D6F000] dark:hover:text-[#06151B] transition-colors inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6F000]"
          >
            <X className="h-4 w-4" />
            <span>بستن</span>
          </button>
        </div>

        <div className="bg-[#06151B] p-2 sm:p-3">
          <div className="relative overflow-hidden rounded-2xl aspect-[4/3] max-h-[70vh] w-full bg-[#06151B] flex items-center justify-center">
            {item.customArt === 'gold-trophy' ? (
              <GoldTrophyArt className="h-full w-full object-contain" />
            ) : (
              <img
                src={item.imageSrc}
                alt={item.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
