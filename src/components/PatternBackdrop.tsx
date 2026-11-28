import React, {useId} from 'react';

interface PatternBackdropProps {
  className?: string;
  maskEdges?: boolean;
}

/**
 * Custom 4-symbol linear SVG pattern:
 * 1. Smartphone  2. Speech bubble  3. Persian question mark (؟)  4. Star
 */
export const PatternBackdrop: React.FC<PatternBackdropProps> = ({
  className = '',
  maskEdges = false,
}) => {
  const rawId = useId();
  const patternId = `agah-pattern-${rawId.replace(/:/g, '')}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={
        maskEdges
          ? {
              maskImage:
                'radial-gradient(ellipse 92% 86% at 50% 50%, rgba(0,0,0,0.45) 0%, #000 58%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 92% 86% at 50% 50%, rgba(0,0,0,0.45) 0%, #000 58%, transparent 100%)',
            }
          : undefined
      }
    >
      <svg
        className="h-full w-full text-[#0E7C54]/[0.11] dark:text-[#D6F000]/[0.09]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="152"
            height="152"
            patternUnits="userSpaceOnUse"
          >
            {/* 1. Smartphone (top-left cell) */}
            <g transform="translate(18, 16)" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="0" y="0" width="18" height="30" rx="3.5" />
              <line x1="6.5" y1="4" x2="11.5" y2="4" />
              <circle cx="9" cy="25.5" r="1.1" fill="currentColor" stroke="none" />
            </g>

            {/* 2. Speech bubble (top-right cell) */}
            <g transform="translate(94, 18)" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 3h20a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H13l-6 5v-5H4a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" />
              <line x1="7" y1="10" x2="19" y2="10" />
              <line x1="7" y1="15" x2="14" y2="15" />
            </g>

            {/* 3. Persian question mark ؟ (bottom-left cell) */}
            <g transform="translate(22, 94)" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 6c-3.5-3.2-9.5-2.6-10.5 2.4-1 4.8 4.2 6.8 6 10.6.8 1.7.7 3.5.7 5" />
              <circle cx="9.2" cy="29.5" r="1.5" fill="currentColor" stroke="none" />
            </g>

            {/* 4. Star (bottom-right cell) */}
            <g transform="translate(98, 94)" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 1l3.3 7.6 8.2.9-6.1 5.5 1.7 8.1L13 18.8l-7.1 4.3 1.7-8.1L1.5 9.5l8.2-.9L13 1z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};
