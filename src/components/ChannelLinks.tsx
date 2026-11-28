import React from 'react';
import {ExternalLink, MessageCircle} from 'lucide-react';
import {DEFAULT_BLE_URL, DEFAULT_EITAA_URL} from '../utils/constants.ts';
import {sanitizeExternalUrl} from '../utils/api.ts';

interface ChannelLinksProps {
  bleUrl?: string;
  eitaaUrl?: string;
  compact?: boolean;
}

export const ChannelLinks: React.FC<ChannelLinksProps> = ({
  bleUrl = DEFAULT_BLE_URL,
  eitaaUrl = DEFAULT_EITAA_URL,
  compact = false,
}) => {
  const safeBle = sanitizeExternalUrl(bleUrl, DEFAULT_BLE_URL);
  const safeEitaa = sanitizeExternalUrl(eitaaUrl, DEFAULT_EITAA_URL);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <a
        href={safeBle}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-center justify-between gap-3 rounded-2xl border border-[#0E7C54]/25 dark:border-emerald-400/25 bg-white dark:bg-[#0C262E]/90 hover:border-[#0E7C54] dark:hover:border-[#D6F000]/70 hover:bg-[#F3FAF6] dark:hover:bg-[#10323B] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000] ${
          compact ? 'px-4 py-3 min-h-[48px]' : 'px-5 py-4 min-h-[58px]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E7C54]/10 dark:bg-emerald-500/15 text-[#0E7C54] dark:text-emerald-300">
            <MessageCircle className="h-5 w-5" />
          </span>
          <div className="text-right min-w-0">
            <div className="font-bold text-sm sm:text-base text-[#0A3528] dark:text-white group-hover:text-[#0E7C54] dark:group-hover:text-[#D6F000] transition-colors">
              کانال در بله
            </div>
            <div className="text-xs text-[#0A3528]/65 dark:text-emerald-200/70 font-mono" dir="ltr">
              @agah_media
            </div>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-[#0A3528]/50 dark:text-emerald-200/60 group-hover:text-[#0E7C54] dark:group-hover:text-[#D6F000] transition-colors" />
      </a>

      <a
        href={safeEitaa}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-center justify-between gap-3 rounded-2xl border border-[#0E7C54]/25 dark:border-amber-400/25 bg-white dark:bg-[#0C262E]/90 hover:border-[#0E7C54] dark:hover:border-[#D6F000]/70 hover:bg-[#F3FAF6] dark:hover:bg-[#10323B] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000] ${
          compact ? 'px-4 py-3 min-h-[48px]' : 'px-5 py-4 min-h-[58px]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
            <MessageCircle className="h-5 w-5" />
          </span>
          <div className="text-right min-w-0">
            <div className="font-bold text-sm sm:text-base text-[#0A3528] dark:text-white group-hover:text-[#0E7C54] dark:group-hover:text-[#D6F000] transition-colors">
              کانال در ایتا
            </div>
            <div className="text-xs text-[#0A3528]/65 dark:text-emerald-200/70 font-mono" dir="ltr">
              @agah_media
            </div>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-[#0A3528]/50 dark:text-emerald-200/60 group-hover:text-[#0E7C54] dark:group-hover:text-[#D6F000] transition-colors" />
      </a>
    </div>
  );
};
