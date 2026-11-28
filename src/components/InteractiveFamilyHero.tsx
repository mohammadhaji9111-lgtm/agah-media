import React, {useEffect, useRef, useState} from 'react';
import {Maximize2, Users} from 'lucide-react';
import type {LightboxPayload} from '../types/quiz.ts';

const HERO_IMAGE_SRC = '/src/assets/images/hero_iranian_family_1795851077453.jpg';

interface InteractiveFamilyHeroProps {
  onZoom: (payload: LightboxPayload) => void;
}

export const InteractiveFamilyHero: React.FC<InteractiveFamilyHeroProps> = ({onZoom}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  const [imgFailed, setImgFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Subtle tilt & 3-layer parallax offsets
  const [tilt, setTilt] = useState({rx: 0, ry: 0});
  const [pointerShift, setPointerShift] = useState({x: 0, y: 0});
  const [isReacting, setIsReacting] = useState(false);
  const [flashKey, setFlashKey] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const triggerTouchReaction = (clientX: number, clientY: number) => {
    const el = frameRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const relY = (clientY - rect.top) / rect.height - 0.5;

    if (!reducedMotion) {
      setTilt({
        rx: Number((-relY * 8).toFixed(2)),
        ry: Number((relX * 9).toFixed(2)),
      });
    }
    setIsReacting(true);
    setFlashKey((k) => k + 1);

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setTilt({rx: 0, ry: 0});
      setIsReacting(false);
    }, 750);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || isReacting) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerShift({x: nx, y: ny});
  };

  const handlePointerLeave = () => {
    if (!isReacting) {
      setPointerShift({x: 0, y: 0});
      setTilt({rx: 0, ry: 0});
    }
  };

  const bgTransform = reducedMotion
    ? 'none'
    : `translate3d(${(pointerShift.x * -6).toFixed(1)}px, ${(pointerShift.y * -6).toFixed(1)}px, 0)`;

  const midTransform = reducedMotion
    ? 'none'
    : `translate3d(${(pointerShift.x * 5).toFixed(1)}px, ${(pointerShift.y * 5).toFixed(1)}px, 0) scale(${isReacting ? 1.015 : 1})`;

  const fgBubbleTransform = reducedMotion
    ? 'none'
    : isReacting
      ? `translate3d(${(pointerShift.x * 10).toFixed(1)}px, -11px, 0) scale(1.07)`
      : `translate3d(${(pointerShift.x * 11).toFixed(1)}px, ${(pointerShift.y * 9).toFixed(1)}px, 0)`;

  return (
    <div className="relative w-full max-w-[460px] lg:max-w-none mx-auto">
      {/* Layer 1: Background Studio Halo */}
      <div
        aria-hidden="true"
        style={{transform: bgTransform}}
        className="pointer-events-none absolute -inset-4 rounded-full bg-radial from-[#0E7C54]/20 via-[#D6F000]/15 to-transparent dark:from-[#D6F000]/25 dark:via-emerald-400/20 blur-2xl transition-transform duration-300 ease-out"
      />

      {/* Interactive 3D Frame */}
      <div
        ref={frameRef}
        role="button"
        tabIndex={0}
        aria-label="تصویر تعاملی خانواده ایرانی در حال شرکت در مسابقه؛ برای واکنش لمسی کلیک کنید"
        onClick={(e) => triggerTouchReaction(e.clientX, e.clientY)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = frameRef.current?.getBoundingClientRect();
            if (rect) {
              triggerTouchReaction(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: reducedMotion
            ? 'none'
            : `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="relative overflow-hidden rounded-3xl border-2 border-[#0E7C54]/25 dark:border-white/20 bg-[#072026] shadow-2xl shadow-[#0A3528]/15 dark:shadow-black/45 aspect-[4/3] cursor-pointer select-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-[#D6F000]"
      >
        {/* Layer 2: Family Portrait */}
        <div
          style={{transform: midTransform}}
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          {!imgFailed ? (
            <img
              src={HERO_IMAGE_SRC}
              alt="خانواده ایرانی در حال شرکت در مسابقه خانوادگی آگاه مدیا با گوشی هوشمند"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              draggable={false}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#072227] to-[#116441] p-6 text-center">
              <Users className="h-14 w-14 text-[#D6F000] mb-3" />
              <p className="font-display text-xl font-bold text-white">
                مسابقه خانوادگی آگاه مدیا
              </p>
            </div>
          )}
        </div>

        {/* Layer 3A: Phone Screen Light Pulse Overlay on Touch/Click */}
        {flashKey > 0 && (
          <div
            key={flashKey}
            aria-hidden="true"
            className="animate-screen-flash pointer-events-none absolute inset-0 bg-radial from-[#D6F000]/40 via-emerald-300/20 to-transparent"
          />
        )}

        {/* Layer 3B: Foreground Floating Question Bubble */}
        <div
          aria-hidden="true"
          style={{transform: fgBubbleTransform}}
          className="pointer-events-none absolute top-3.5 right-3.5 sm:top-4 sm:right-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          <svg
            width="46"
            height="46"
            viewBox="0 0 48 48"
            className={`drop-shadow-lg transition-all duration-500 ${
              isReacting ? 'text-[#D6F000]' : 'text-white/90'
            }`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 8h28a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H24l-8 7v-7h-6a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z"
              fill="#06151B"
              fillOpacity="0.72"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M27.2 16.5c-2.8-2.2-7-1.6-7.6 1.9-.6 3 2.8 4.4 4.1 6.9.5 1 .5 2.1.5 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="24.2" cy="31.5" r="1.4" fill="currentColor" />
          </svg>
        </div>

        {/* Corner Dedicated Zoom Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onZoom({
              title: 'مسابقه خانوادگی آگاه مدیا',
              subtitle: 'به مناسبت ولادت امام حسین (ع)',
              imageSrc: HERO_IMAGE_SRC,
              alt: 'نمای بزرگ تصویر خانواده ایرانی در حال شرکت در مسابقه خانوادگی آگاه مدیا',
            });
          }}
          className="absolute bottom-3 left-3 z-10 min-h-[40px] px-3 py-2 rounded-xl border border-white/25 bg-[#06151B]/80 backdrop-blur-md text-white hover:bg-[#D6F000] hover:text-[#06151B] hover:border-[#D6F000] transition-colors inline-flex items-center gap-1.5 text-xs font-bold shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6F000]"
        >
          <Maximize2 className="h-3.5 w-3.5 shrink-0" />
          <span>بزرگنمایی تصویر</span>
        </button>
      </div>
    </div>
  );
};
