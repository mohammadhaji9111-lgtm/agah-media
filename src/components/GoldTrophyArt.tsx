import React from 'react';

interface GoldTrophyArtProps {
  className?: string;
}

export const GoldTrophyArt: React.FC<GoldTrophyArtProps> = ({className = 'w-full h-full'}) => {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="جام طلایی نفر اول با نور گرم"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="goldBg" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#3B2B0A" />
          <stop offset="48%" stopColor="#0E2E26" />
          <stop offset="100%" stopColor="#06151B" />
        </radialGradient>
        <radialGradient id="warmHalo" cx="50%" cy="38%" r="42%">
          <stop offset="0%" stopColor="#FFD86B" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#F5A623" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldCup" x1="15%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="28%" stopColor="#F7C948" />
          <stop offset="62%" stopColor="#D69412" />
          <stop offset="100%" stopColor="#8B5A06" />
        </linearGradient>
        <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C98A10" />
          <stop offset="35%" stopColor="#FFF5C4" />
          <stop offset="68%" stopColor="#F2BA2E" />
          <stop offset="100%" stopColor="#9A6408" />
        </linearGradient>
        <linearGradient id="goldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FFE082" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pedestalTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B5B4E" />
          <stop offset="100%" stopColor="#0C2A2A" />
        </linearGradient>
        <linearGradient id="pedestalFront" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#113C38" />
          <stop offset="100%" stopColor="#07191D" />
        </linearGradient>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="300" fill="url(#goldBg)" />
      <circle cx="200" cy="120" r="135" fill="url(#warmHalo)" />

      {/* Pedestal */}
      <path d="M118 242 L200 222 L282 242 L200 264 Z" fill="url(#pedestalTop)" stroke="#FFD56A" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M118 242 L200 264 L200 300 L118 300 Z" fill="url(#pedestalFront)" />
      <path d="M282 242 L200 264 L200 300 L282 300 Z" fill="#092124" />
      <ellipse cx="200" cy="242" rx="44" ry="8" fill="#061317" fillOpacity="0.65" />

      {/* Trophy Base */}
      <path d="M158 232 C158 225 242 225 242 232 L248 244 C248 249 152 249 152 244 Z" fill="url(#goldCup)" />
      <ellipse cx="200" cy="227" rx="34" ry="5.5" fill="url(#goldRim)" />

      {/* Stem */}
      <path d="M188 186 C192 204 180 218 172 227 L228 227 C220 218 208 204 212 186 Z" fill="url(#goldCup)" />
      <ellipse cx="200" cy="196" rx="18" ry="5" fill="url(#goldRim)" />

      {/* Left & Right Sculpted Handles */}
      <path
        d="M144 82 C108 82 104 134 134 150 C145 156 154 152 158 144"
        fill="none"
        stroke="url(#goldRim)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M256 82 C292 82 296 134 266 150 C255 156 246 152 242 144"
        fill="none"
        stroke="url(#goldRim)"
        strokeWidth="11"
        strokeLinecap="round"
      />

      {/* Main Cup Body */}
      <path
        d="M140 66 L260 66 C260 132 236 184 200 189 C164 184 140 132 140 66 Z"
        fill="url(#goldCup)"
      />

      {/* Specular Highlight */}
      <path
        d="M153 74 C155 122 169 162 188 176 C176 155 168 118 166 74 Z"
        fill="url(#goldHighlight)"
      />

      {/* Laurel Accent Engraving */}
      <g fill="none" stroke="#FFF4BE" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
        <path d="M174 114 C170 128 177 142 189 149" />
        <path d="M226 114 C230 128 223 142 211 149" />
        <polygon
          points="200,104 204.5,113.5 215,115 207.5,122.2 209.3,132.5 200,127.6 190.7,132.5 192.5,122.2 185,115 195.5,113.5"
          fill="#FFF3BA"
          fillOpacity="0.65"
          stroke="none"
        />
      </g>

      {/* Top Cup Rim */}
      <ellipse cx="200" cy="66" rx="60" ry="11" fill="url(#goldRim)" />
      <ellipse cx="200" cy="66" rx="51" ry="7" fill="#7D4F05" />
      <ellipse cx="200" cy="67.5" rx="46" ry="5" fill="#B57A0C" />

      {/* Warm Light Sparkles */}
      <g fill="#FFE68C">
        <circle cx="118" cy="68" r="2.2" opacity="0.8" />
        <circle cx="284" cy="76" r="1.8" opacity="0.7" />
        <circle cx="272" cy="176" r="2.5" opacity="0.75" />
        <circle cx="132" cy="186" r="1.7" opacity="0.6" />
      </g>
    </svg>
  );
};
