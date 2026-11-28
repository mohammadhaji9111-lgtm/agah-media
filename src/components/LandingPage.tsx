import React, {useState} from 'react';
import {ArrowLeft, CalendarDays, Clock, Maximize2} from 'lucide-react';
import type {DidYouKnowTip} from '../data/didYouKnow.ts';
import type {LightboxPayload} from '../types/quiz.ts';
import {ChannelLinks} from './ChannelLinks.tsx';
import {DidYouKnowCard} from './DidYouKnowCard.tsx';
import {GoldTrophyArt} from './GoldTrophyArt.tsx';
import {InteractiveFamilyHero} from './InteractiveFamilyHero.tsx';
import {PatternBackdrop} from './PatternBackdrop.tsx';

const SILVER_TROPHY_SRC = '/src/assets/images/prize_silver_trophy_1795851786075.jpg';
const BRONZE_TROPHY_SRC = '/src/assets/images/prize_bronze_trophy_1795851786726.jpg';
const GIFT_BOXES_SRC = '/src/assets/images/prize_gift_boxes_1795851787834.jpg';

interface LandingPageProps {
  hasResumeAttempt: boolean;
  didYouKnowTip: DidYouKnowTip | null;
  onDismissDidYouKnow: () => void;
  onStartQuiz: () => void;
  onZoomImage: (payload: LightboxPayload) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  hasResumeAttempt,
  didYouKnowTip,
  onDismissDidYouKnow,
  onStartQuiz,
  onZoomImage,
}) => {
  const [silverErr, setSilverErr] = useState(false);
  const [bronzeErr, setBronzeErr] = useState(false);
  const [giftsErr, setGiftsErr] = useState(false);

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden hero-atmosphere-day dark:hero-atmosphere-night pt-6 pb-10 sm:pt-11 sm:pb-16 lg:pt-14 lg:pb-20 transition-colors">
        {/* Custom 4-symbol pattern around margins of family visual */}
        <PatternBackdrop maskEdges />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* Headline & Immediate Mobile Above-the-Fold CTA */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs sm:text-base font-semibold text-[#0E7C54] dark:text-[#D6F000] tracking-wide mb-2 sm:mb-3">
              به مناسبت ولادت امام حسین (ع)
            </p>
            <h1
              className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.5rem] font-black text-[#0A3528] dark:text-white leading-tight mb-5"
              style={{textWrap: 'balance'}}
            >
              مسابقه خانوادگی آگاه مدیا
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 sm:mb-9">
              <button
                type="button"
                onClick={onStartQuiz}
                className="w-full sm:w-auto min-h-[50px] sm:min-h-[52px] px-8 py-3.5 rounded-2xl bg-[#0E7C54] text-white dark:bg-[#D6F000] dark:text-[#06151B] font-extrabold text-base sm:text-lg shadow-lg shadow-[#0A3528]/15 dark:shadow-black/30 hover:bg-[#0b6645] dark:hover:bg-[#e5ff1a] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-white"
              >
                <span>{hasResumeAttempt ? 'ادامه یا مشاهده نتیجه آزمون' : 'شروع مسابقه'}</span>
                <ArrowLeft className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Interactive Layered Family Hero + Flanking Info Cards */}
          <div className="relative mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-6">
            {/* Desktop Right Card (RTL start) */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="rounded-2xl border border-[#0E7C54]/20 dark:border-white/15 bg-white/85 dark:bg-[#0A2226]/85 backdrop-blur-md p-5 text-right shadow-sm">
                <div className="flex items-center gap-2.5 text-[#0E7C54] dark:text-[#D6F000] mb-2">
                  <CalendarDays className="h-5 w-5 shrink-0" />
                  <span className="font-bold text-base">۱۰ روز فرصت شرکت</span>
                </div>
                <p className="text-sm leading-6 text-[#0A3528]/80 dark:text-emerald-50/80">
                  شرکت در مسابقه خانوادگی با موضوع سواد رسانه‌ای و امنیت خانواده
                </p>
              </div>
            </div>

            {/* Center Layered Family Visual */}
            <div className="lg:col-span-6">
              <InteractiveFamilyHero onZoom={onZoomImage} />
            </div>

            {/* Desktop Left Card (RTL end) */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="rounded-2xl border border-[#0E7C54]/20 dark:border-white/15 bg-white/85 dark:bg-[#0A2226]/85 backdrop-blur-md p-5 text-right shadow-sm">
                <div className="flex items-center gap-2.5 text-[#0E7C54] dark:text-[#D6F000] mb-2">
                  <Clock className="h-5 w-5 shrink-0" />
                  <span className="font-bold text-base">۶۰ ثانیه برای هر سؤال</span>
                </div>
                <p className="text-sm leading-6 text-[#0A3528]/80 dark:text-emerald-50/80">
                  ۲۰ سؤال در هر مجموعه با زمان اختصاصی ۶۰ ثانیه برای هر پرسش
                </p>
              </div>
            </div>
          </div>

          {/* Mobile First-Viewport Highlight Cards */}
          <div className="mt-4 grid grid-cols-2 gap-3 lg:hidden">
            <div className="rounded-2xl border border-[#0E7C54]/20 dark:border-white/15 bg-white/90 dark:bg-[#0A2226]/85 backdrop-blur-md p-3.5 text-right">
              <div className="flex items-center gap-1.5 text-[#0E7C54] dark:text-[#D6F000] mb-1">
                <CalendarDays className="h-4 w-4 shrink-0" />
                <span className="font-bold text-xs sm:text-sm">۱۰ روز فرصت شرکت</span>
              </div>
              <p className="text-[11px] sm:text-xs leading-5 text-[#0A3528]/75 dark:text-emerald-50/80">
                بازهٔ ویژه مسابقه خانوادگی
              </p>
            </div>
            <div className="rounded-2xl border border-[#0E7C54]/20 dark:border-white/15 bg-white/90 dark:bg-[#0A2226]/85 backdrop-blur-md p-3.5 text-right">
              <div className="flex items-center gap-1.5 text-[#0E7C54] dark:text-[#D6F000] mb-1">
                <Clock className="h-4 w-4 shrink-0" />
                <span className="font-bold text-xs sm:text-sm">۶۰ ثانیه برای هر سؤال</span>
              </div>
              <p className="text-[11px] sm:text-xs leading-5 text-[#0A3528]/75 dark:text-emerald-50/80">
                ۲۰ سؤال در هر مجموعه
              </p>
            </div>
          </div>

          {/* Did You Know Card (does not block Start Quiz path) */}
          {didYouKnowTip && (
            <div className="mt-5 sm:mt-8">
              <DidYouKnowCard tip={didYouKnowTip} onDismiss={onDismissDidYouKnow} />
            </div>
          )}
        </div>
      </section>

      {/* VISUAL PRIZES SHOWCASE SECTION */}
      <section
        id="prizes"
        className="relative overflow-hidden bg-[#F5EFE0] dark:bg-[#06151B] py-12 sm:py-20 border-t border-[#0A3528]/10 dark:border-white/10 transition-colors"
      >
        {/* 4-Symbol Pattern behind Prizes Section */}
        <PatternBackdrop />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-8 sm:mb-10 text-right">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white mb-2">
              ویترین جوایز مسابقه
            </h2>
            <p className="text-sm sm:text-base text-[#0A3528]/75 dark:text-emerald-100/75">
              برای مشاهدهٔ تصویر کامل هر جایزه روی آن بزنید
            </p>
          </div>

          {/* Top 3 Prize Cards (1st slightly more prominent) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {/* 1st Place: Gold Trophy (Prominent) */}
            <article className="md:-translate-y-1.5 rounded-3xl border-2 border-[#D69412]/70 dark:border-[#D6F000]/75 bg-white dark:bg-[#0B2529] shadow-xl shadow-[#D69412]/10 dark:shadow-[#D6F000]/10 overflow-hidden flex flex-col">
              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    title: 'جایزه نفر اول',
                    subtitle: '۱۲ میلیون تومان',
                    customArt: 'gold-trophy',
                    alt: 'جام طلایی نفر اول با نور گرم',
                  })
                }
                aria-label="بزرگنمایی تصویر جایزه نفر اول - ۱۲ میلیون تومان"
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#06151B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D6F000]"
              >
                <GoldTrophyArt className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />
                <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-[#06151B]/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <Maximize2 className="h-3 w-3" />
                  <span>بزرگنمایی</span>
                </span>
              </button>

              <div className="p-5 text-right flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-extrabold text-[#B87700] dark:text-[#D6F000] mb-1">
                    نفر اول
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white tabular-nums">
                    ۱۲ میلیون تومان
                  </div>
                </div>
              </div>
            </article>

            {/* 2nd Place: Silver Trophy */}
            <article className="rounded-3xl border border-[#0A3528]/12 dark:border-white/15 bg-white dark:bg-[#0A2226] shadow-md overflow-hidden flex flex-col">
              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    title: 'جایزه نفر دوم',
                    subtitle: '۸ میلیون تومان',
                    imageSrc: SILVER_TROPHY_SRC,
                    alt: 'جام نقره‌ای نفر دوم با انعکاس آبی',
                  })
                }
                aria-label="بزرگنمایی تصویر جایزه نفر دوم - ۸ میلیون تومان"
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#06151B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D6F000]"
              >
                {!silverErr ? (
                  <img
                    src={SILVER_TROPHY_SRC}
                    alt="جام نقره‌ای نفر دوم با انعکاس آبی"
                    referrerPolicy="no-referrer"
                    onError={() => setSilverErr(true)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0A2E38] text-sky-200 font-bold">
                    جام نقره‌ای نفر دوم
                  </div>
                )}
                <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-[#06151B]/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <Maximize2 className="h-3 w-3" />
                  <span>بزرگنمایی</span>
                </span>
              </button>

              <div className="p-5 text-right flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-bold text-[#0E7C54] dark:text-sky-300 mb-1">
                    نفر دوم
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white tabular-nums">
                    ۸ میلیون تومان
                  </div>
                </div>
              </div>
            </article>

            {/* 3rd Place: Bronze Trophy */}
            <article className="rounded-3xl border border-[#0A3528]/12 dark:border-white/15 bg-white dark:bg-[#0A2226] shadow-md overflow-hidden flex flex-col">
              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    title: 'جایزه نفر سوم',
                    subtitle: '۵ میلیون تومان',
                    imageSrc: BRONZE_TROPHY_SRC,
                    alt: 'جام برنزی نفر سوم با نور مسی',
                  })
                }
                aria-label="بزرگنمایی تصویر جایزه نفر سوم - ۵ میلیون تومان"
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#06151B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D6F000]"
              >
                {!bronzeErr ? (
                  <img
                    src={BRONZE_TROPHY_SRC}
                    alt="جام برنزی نفر سوم با نور مسی"
                    referrerPolicy="no-referrer"
                    onError={() => setBronzeErr(true)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0E2B2A] text-amber-200 font-bold">
                    جام برنزی نفر سوم
                  </div>
                )}
                <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-[#06151B]/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <Maximize2 className="h-3 w-3" />
                  <span>بزرگنمایی</span>
                </span>
              </button>

              <div className="p-5 text-right flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-bold text-[#0E7C54] dark:text-amber-300 mb-1">
                    نفر سوم
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white tabular-nums">
                    ۵ میلیون تومان
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Wide 48 Gift Boxes Card */}
          <article className="mt-5 rounded-3xl border border-[#0E7C54]/25 dark:border-emerald-400/25 bg-white dark:bg-[#0A2226] shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
            <button
              type="button"
              onClick={() =>
                onZoomImage({
                  title: '۴۸ جایزهٔ ویژهٔ نقدی',
                  subtitle: 'مبلغ هر جایزه: ۱ میلیون و ۵۰۰ هزار تومان',
                  imageSrc: GIFT_BOXES_SRC,
                  alt: 'چند جعبه هدیه برای ۴۸ جایزه یک میلیون و پانصد هزار تومانی',
                })
              }
              aria-label="بزرگنمایی تصویر ۴۸ جایزه ۱ میلیون و ۵۰۰ هزار تومانی"
              className="group relative md:col-span-5 aspect-[4/3] w-full h-full overflow-hidden bg-[#06151B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D6F000]"
            >
              {!giftsErr ? (
                <img
                  src={GIFT_BOXES_SRC}
                  alt="تصویر چند جعبه هدیه برای ۴۸ جایزه نقدی"
                  referrerPolicy="no-referrer"
                  onError={() => setGiftsErr(true)}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0D3D2F] text-[#D6F000] font-bold">
                  جعبه‌های هدیه مسابقه
                </div>
              )}
              <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-[#06151B]/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                <Maximize2 className="h-3 w-3" />
                <span>بزرگنمایی</span>
              </span>
            </button>

            <div className="md:col-span-7 p-6 sm:p-8 text-right">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-5xl sm:text-6xl font-black text-[#0E7C54] dark:text-[#D6F000] tabular-nums leading-none">
                  ۴۸
                </span>
                <span className="font-display text-xl sm:text-2xl font-extrabold text-[#0A3528] dark:text-white">
                  جایزهٔ نقدی ویژه
                </span>
              </div>
              <p className="text-base sm:text-xl font-bold text-[#0A3528]/90 dark:text-emerald-50/90 tabular-nums">
                مبلغ هر جایزه: ۱ میلیون و ۵۰۰ هزار تومان
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* SOURCE OF QUESTIONS SECTION */}
      <section
        id="source"
        className="bg-[#FAF6EB] dark:bg-[#06151B] pb-16 pt-10 sm:pb-24 sm:pt-14 transition-colors"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#0A3528]/12 dark:border-white/12 bg-white dark:bg-[#0A2226] p-6 sm:p-10 shadow-sm">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#0A3528] dark:text-white mb-4">
              منبع سؤال‌ها
            </h2>
            <p className="text-base sm:text-lg leading-8 text-[#0A3528]/90 dark:text-emerald-50/90 max-w-3xl mb-3">
              سؤال‌ها از مطالب کانال آگاه مدیا انتخاب شده‌اند. هنگام مسابقه هم می‌توانید از کانال کمک بگیرید.
            </p>
            <p className="text-sm leading-7 text-amber-700 dark:text-amber-200/90 mb-7">
              راهنما: با باز کردن کانال در حین پاسخ‌گویی، زمان ۶۰ ثانیه‌ای سؤال متوقف نمی‌شود و ادامه دارد.
            </p>

            <ChannelLinks />

            <div className="mt-8 pt-6 border-t border-[#0A3528]/10 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <p className="text-sm text-[#0A3528]/75 dark:text-emerald-100/75">
                آماده‌اید؟ مجموعه سؤال خود را انتخاب کنید و مسابقه را آغاز نمایید.
              </p>
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[48px] px-7 py-3 rounded-xl bg-[#0E7C54] text-white dark:bg-[#D6F000] dark:text-[#06151B] font-extrabold text-sm sm:text-base hover:bg-[#0b6645] dark:hover:bg-[#e5ff1a] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C54] dark:focus-visible:outline-white"
              >
                {hasResumeAttempt ? 'بازگشت به آزمون' : 'انتخاب مجموعه و شروع'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#0A3528]/10 dark:border-white/10 bg-[#F1ECE0] dark:bg-[#041015] py-7 transition-colors">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#0A3528]/70 dark:text-emerald-100/60">
          <span>مسابقه خانوادگی آگاه مدیا · به مناسبت ولادت امام حسین (ع)</span>
          <div className="flex items-center gap-6">
            <a href="#prizes" className="hover:text-[#0E7C54] dark:hover:text-white transition-colors">
              جوایز
            </a>
            <a href="#source" className="hover:text-[#0E7C54] dark:hover:text-white transition-colors">
              منبع سؤال‌ها
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
};
