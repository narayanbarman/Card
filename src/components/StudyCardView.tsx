import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  CircleHelp,
  Eye,
  Layers,
  Lightbulb,
  Shuffle,
  Sparkles,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { SUBJECT_MAP, StudyCard, toBengaliDigits } from '../types/card';
import { getCardHeroEmoji, getPointEmoji, getTipEmoji } from '../utils/cardEmoji';
import { ScratchReveal } from './ScratchReveal';

export type CardMotion = 'idle' | 'enter-left' | 'shuffle';
export type DismissStyle = 'right' | 'left' | 'peel';

export interface ExitingCardSnapshot {
  key: number;
  card: StudyCard;
  positionLabel: string;
  isRead: boolean;
  isBookmarked: boolean;
  style: DismissStyle;
  selectedOption: number | null;
  showAnswer: boolean;
}

interface StudyCardViewProps {
  card: StudyCard;
  upcomingCards: StudyCard[];
  bundleRemaining: number;
  positionLabel: string;
  isRead: boolean;
  isBookmarked: boolean;
  bookmarkedCount?: number;
  cardMotion: CardMotion;
  exitingCard: ExitingCardSnapshot | null;
  sparkSignal: number;
  onToggleRead: () => void;
  onToggleBookmark: () => void;
  onDismissNext: (
    style: DismissStyle,
    answerSnapshot?: { selectedOption: number | null; showAnswer: boolean }
  ) => void;
  onPrev: () => void;
  onShuffle: () => void;
  onAnswerFeedback: (isCorrect: boolean) => void;
  onScratchTick?: () => void;
  onScratchReveal?: () => void;
}

const DECK_SPARKS = [
  { tx: '-88px', ty: '-36px', rot: '-35deg', color: '#f59e0b', size: 'h-2.5 w-2.5' },
  { tx: '-48px', ty: '-68px', rot: '-20deg', color: '#06b6d4', size: 'h-2.5 w-2.5' },
  { tx: '18px', ty: '-72px', rot: '40deg', color: '#8b5cf6', size: 'h-2 w-3.5' },
  { tx: '82px', ty: '-38px', rot: '30deg', color: '#10b981', size: 'h-2.5 w-2.5' },
  { tx: '92px', ty: '18px', rot: '-30deg', color: '#ec4899', size: 'h-2 w-3' },
  { tx: '36px', ty: '52px', rot: '-35deg', color: '#3b82f6', size: 'h-2 w-2.5' },
];

interface CardFaceProps {
  card: StudyCard;
  positionLabel: string;
  isRead: boolean;
  isBookmarked: boolean;
  bookmarkedCount?: number;
  selectedOption: number | null;
  showAnswer: boolean;
  isOverlay?: boolean;
  dragX?: number;
  showNextHint?: boolean;
  showPrevHint?: boolean;
  onSelectOption?: (idx: number) => void;
  onRevealAnswer?: () => void;
  onToggleBookmark?: () => void;
  onToggleRead?: () => void;
  onDismissX?: () => void;
  onDismissNext?: () => void;
  onPrev?: () => void;
  onShuffle?: () => void;
  onScratchTick?: () => void;
  onScratchReveal?: () => void;
}

function CardFace({
  card,
  positionLabel,
  isRead,
  isBookmarked,
  bookmarkedCount = 0,
  selectedOption,
  showAnswer,
  isOverlay = false,
  showNextHint = false,
  showPrevHint = false,
  onSelectOption,
  onRevealAnswer,
  onToggleBookmark,
  onToggleRead,
  onDismissX,
  onDismissNext,
  onPrev,
  onShuffle,
  onScratchTick,
  onScratchReveal,
}: CardFaceProps) {
  const subject = SUBJECT_MAP[card.subject];
  const isQuestion = card.kind === 'question';
  const isTrick = card.kind === 'trick';
  const isCorrect =
    isQuestion && selectedOption !== null && selectedOption === card.answerIndex;
  const heroEmoji = getCardHeroEmoji(card);
  const tipEmoji = getTipEmoji(card);
  const bengaliOptLabels = ['ক', 'খ', 'গ', 'ঘ'];

  return (
    <>
      {/* Vibrant gradient top accent ribbon */}
      <div className={`h-1.5 sm:h-2.5 w-full shrink-0 bg-gradient-to-r ${subject.headerGradient}`} />

      {/* Subtle drag indicator badge */}
      {!isOverlay && showNextHint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-18 z-20 flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-3.5 py-1 text-xs font-bold text-white shadow-lg"
        >
          <X className="h-3.5 w-3.5" />
          পরের কার্ড
        </div>
      )}
      {!isOverlay && showPrevHint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-18 z-20 flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 px-3.5 py-1 text-xs font-bold text-white shadow-lg"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          আগের কার্ড
        </div>
      )}

      {/* Card Header with Bookmark, Read & prominent Cross (×) dismiss/next button attached inside */}
      <div className="flex shrink-0 items-start justify-between gap-2 px-3 pt-2 pb-1.5 sm:px-8 sm:pt-6 sm:pb-4 border-b border-slate-100/90 dark:border-slate-800/80">
        <div className="min-w-0 space-y-0.5 sm:space-y-1">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[10.5px] sm:text-[13.5px] text-slate-500 dark:text-slate-400">
            <span className={`font-bold ${subject.color} ${subject.darkColor}`}>
              {subject.shortLabel}
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="font-medium text-slate-600 dark:text-slate-300 truncate max-w-[105px] sm:max-w-none">
              {card.topic}
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="font-display font-semibold text-slate-400 dark:text-slate-500">
              #{toBengaliDigits(String(card.id).padStart(3, '0'))}
            </span>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 text-[10.5px] sm:text-[13px] font-semibold">
            {isQuestion ? (
              <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                <CircleHelp className="h-3 w-3 sm:h-4 sm:w-4" />
                MCQ প্রশ্ন
              </span>
            ) : isTrick ? (
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
                শর্ট ট্রিক
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                সারসংক্ষেপ
              </span>
            )}
            {card.scratchSecret && (
              <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-300">
                · 🎁 স্ক্র্যাচ
              </span>
            )}
            {isRead && (
              <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
                · <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> পড়া
              </span>
            )}
          </div>
        </div>

        {/* Attached top-right actions including Save (with live count badge) & bold Cross (×) button */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 -mr-0.5 -mt-0.5">
          <button
            type="button"
            onClick={onToggleBookmark}
            tabIndex={isOverlay ? -1 : undefined}
            aria-label={isBookmarked ? 'সেভ তালিকা থেকে সরান' : 'কার্ডটি সেভ করুন'}
            className={`relative flex h-8 sm:h-11 items-center justify-center gap-1 rounded-lg sm:rounded-2xl px-1.5 sm:px-2.5 transition-all active:scale-90 ${
              isBookmarked
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/25 dark:text-amber-200 ring-1 ring-amber-300/80 dark:ring-amber-500/40 shadow-xs'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5 sm:h-5 sm:w-5 shrink-0"
              fill={isBookmarked ? 'currentColor' : 'none'}
            />
            {!isOverlay && (
              <span
                className={`font-display text-[10.5px] sm:text-xs font-extrabold leading-none ${
                  isBookmarked ? 'text-amber-800 dark:text-amber-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {toBengaliDigits(bookmarkedCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleRead}
            tabIndex={isOverlay ? -1 : undefined}
            aria-label={isRead ? 'অপঠিত করুন' : 'পড়া হয়েছে চিহ্নিত করুন'}
            className={`flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-lg sm:rounded-2xl transition-all active:scale-90 ${
              isRead
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 shadow-xs'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Check className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={isRead ? 2.6 : 2} />
          </button>

          <button
            type="button"
            onClick={onDismissX}
            tabIndex={isOverlay ? -1 : undefined}
            aria-label="কার্ডটি সরিয়ে পরের কার্ড দেখুন"
            title="সরিয়ে পরের কার্ড দেখুন (→)"
            className="flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-lg sm:rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/30 hover:brightness-110 hover:rotate-90 active:scale-90 transition-all duration-200"
          >
            <X className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={2.7} />
          </button>
        </div>
      </div>

      {/* Inner scroll only if extremely long text on tiny phones; header & Next button stay 100% locked visible! */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain lg:overflow-visible flex flex-col px-3 py-2 sm:px-8 sm:py-7">
        <div className="flex items-start gap-2 sm:gap-4">
          <div
            aria-hidden="true"
            className={`flex h-8 w-8 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-lg sm:rounded-2xl border ${subject.softBg} ${subject.bundleBorder} text-base sm:text-3xl shadow-xs`}
          >
            {heroEmoji}
          </div>
          <h2 className="font-display text-[16.5px] sm:text-[29px] lg:text-[31px] font-bold leading-[1.2] sm:leading-[1.28] text-slate-900 dark:text-white tracking-tight pt-0.5">
            {card.title}
          </h2>
        </div>

        <p className="mt-1.5 sm:mt-3.5 text-[13px] sm:text-[18px] leading-[1.48] sm:leading-[1.85] text-slate-700 dark:text-slate-200 select-text">
          {card.content}
        </p>

        {/* Note/Trick WITH scratchSecret: THE MAIN SUMMARY AREA ITSELF is the scratch-off card! */}
        {!isQuestion && card.scratchSecret && !isOverlay && (
          <ScratchReveal
            key={card.id}
            cardId={card.id}
            label={isTrick ? 'ঘষে শর্ট ট্রিক ও মূল তথ্য দেখুন' : 'ঘষে মূল সারসংক্ষেপ দেখুন'}
            className="mt-2 sm:mt-5"
            onScratchTick={onScratchTick}
            onRevealComplete={onScratchReveal}
          >
            {card.points && card.points.length > 0 && (
              <ul className="space-y-1 sm:space-y-3">
                {card.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-1.5 sm:gap-3 text-[12.5px] sm:text-[16.5px] leading-[1.4] sm:leading-[1.75] text-slate-800 dark:text-slate-100"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[13px] sm:text-[18px] leading-snug"
                    >
                      {getPointEmoji(point, idx, card.subject, card.id)}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-2 sm:mt-3 pt-1.5 sm:pt-2.5 border-t border-amber-200/80 dark:border-amber-500/30 flex items-start gap-1.5 text-[12.5px] sm:text-[15.5px] font-bold text-amber-900 dark:text-amber-200 leading-snug">
              <span aria-hidden="true" className="shrink-0">🎁</span>
              <span>{card.scratchSecret}</span>
            </div>

            {card.explanation && (
              <div className="mt-1.5 text-[11.5px] sm:text-[14.5px] leading-[1.4] sm:leading-[1.68] text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                <span aria-hidden="true" className="shrink-0">{tipEmoji}</span>
                <span>
                  <strong className="text-slate-700 dark:text-slate-100">টিপস:</strong>{' '}
                  {card.explanation}
                </span>
              </div>
            )}
          </ScratchReveal>
        )}

        {/* Exiting overlay placeholder for scratch note/trick card so hidden text never flashes */}
        {!isQuestion && card.scratchSecret && isOverlay && (
          <div className="mt-2 sm:mt-5 rounded-2xl sm:rounded-3xl border-2 border-amber-300/80 dark:border-amber-600/40 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 dark:from-amber-950/40 dark:to-orange-950/30 p-6 text-center text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
            ✨ স্ক্র্যাচ কার্ড · মূল তথ্য ঘষে দেখুন
          </div>
        )}

        {/* Normal Note/Trick (no scratch) — colorful summary points box */}
        {!isQuestion && !card.scratchSecret && card.points && card.points.length > 0 && (
          <div className={`mt-2 sm:mt-6 rounded-xl sm:rounded-3xl p-2 sm:p-6 border ${subject.softBg} ${subject.bundleBorder}`}>
            <div className={`mb-1 sm:mb-3.5 flex items-center gap-1 text-[10px] sm:text-[13px] font-bold uppercase tracking-wide ${subject.color} ${subject.darkColor}`}>
              <span aria-hidden="true">{isTrick ? '⚡' : '📝'}</span>
              {isTrick ? 'শর্ট ট্রিক ও মূল সূত্রসমূহ' : 'মূল পয়েন্ট ও মনে রাখার তথ্য'}
            </div>
            <ul className="space-y-1 sm:space-y-3.5">
              {card.points.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-1.5 sm:gap-3 text-[12.5px] sm:text-[17px] leading-[1.4] sm:leading-[1.82] text-slate-800 dark:text-slate-100 select-text"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[13px] sm:text-[19px] leading-snug"
                  >
                    {getPointEmoji(point, idx, card.subject, card.id)}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Compact-on-mobile Interactive MCQ Options */}
        {isQuestion && card.options && (
          <div className="mt-2 sm:mt-6 space-y-1.5 sm:space-y-3">
            {card.options.map((opt, idx) => {
              const chosen = selectedOption === idx;
              const right = card.answerIndex === idx;
              const revealCorrect = (selectedOption !== null || showAnswer) && right;
              const revealWrong = chosen && !right;

              let stateClass =
                'border-slate-200/90 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-800/55 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10';
              if (revealCorrect) {
                stateClass =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 shadow-sm';
              } else if (revealWrong) {
                stateClass =
                  'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-950 dark:text-rose-100';
              }

              const motionClass =
                !isOverlay && chosen
                  ? right
                    ? 'animate-option-correct'
                    : 'animate-option-wrong'
                  : '';

              return (
                <button
                  key={idx}
                  type="button"
                  tabIndex={isOverlay ? -1 : undefined}
                  onClick={() => onSelectOption?.(idx)}
                  className={`flex w-full min-h-[39px] sm:min-h-[58px] items-center justify-between gap-2 sm:gap-3 rounded-xl sm:rounded-2xl border-2 px-2.5 sm:px-5 py-1.5 sm:py-3.5 text-left text-[13px] sm:text-[17.5px] leading-snug transition-colors active:scale-[0.99] ${stateClass} ${motionClass}`}
                >
                  <span className="flex items-center gap-2.5 sm:gap-3.5">
                    <span
                      className={`inline-flex h-6.5 w-6.5 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold ${
                        revealCorrect
                          ? 'bg-emerald-500 text-white'
                          : revealWrong
                            ? 'bg-rose-500 text-white'
                            : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                      }`}
                    >
                      {bengaliOptLabels[idx] ?? idx + 1}
                    </span>
                    <span className="font-medium">{opt}</span>
                  </span>
                  {revealCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {revealWrong && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                </button>
              );
            })}

            {!showAnswer && selectedOption === null && (
              <button
                type="button"
                tabIndex={isOverlay ? -1 : undefined}
                onClick={onRevealAnswer}
                className="mt-1 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
              >
                <Eye className="h-4 w-4" />
                সঠিক উত্তর ও ব্যাখ্যা দেখুন
              </button>
            )}

            {(showAnswer || selectedOption !== null) && card.explanation && (
              <div
                className={`mt-4 rounded-2xl border p-4 sm:p-5 text-[15.5px] sm:text-[16.5px] leading-[1.82] ${
                  selectedOption === null
                    ? 'border-indigo-200 bg-indigo-50/75 text-indigo-950 dark:border-indigo-800/70 dark:bg-indigo-500/10 dark:text-indigo-100'
                    : isCorrect
                      ? 'border-emerald-300 bg-emerald-50/85 text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-500/10 dark:text-emerald-100'
                      : 'border-rose-300 bg-rose-50/85 text-rose-950 dark:border-rose-800/70 dark:bg-rose-500/10 dark:text-rose-100'
                }`}
              >
                <div className="mb-1.5 flex items-center gap-1.5 font-display text-sm sm:text-[15px] font-bold">
                  <Lightbulb className="h-4 w-4 shrink-0" />
                  {selectedOption === null
                    ? 'সঠিক উত্তর ও ব্যাখ্যা'
                    : isCorrect
                      ? 'দারুণ! একদম সঠিক উত্তর।'
                      : 'ভুল হয়েছে — সঠিক ব্যাখ্যা দেখে নিন:'}
                </div>
                <p className="select-text">{card.explanation}</p>
              </div>
            )}
          </div>
        )}

        {/* Compact inline Scratch-Off bonus strip ONLY for MCQ question cards */}
        {isQuestion && card.scratchSecret && !isOverlay && (
          <ScratchReveal
            key={card.id}
            cardId={card.id}
            compact
            label="ঘষে মনে রাখার গোপন ট্রিক দেখুন"
            className="mt-2 sm:mt-4"
            onScratchTick={onScratchTick}
            onRevealComplete={onScratchReveal}
          >
            <div className="font-display text-[13px] sm:text-[15.5px] font-bold leading-snug text-slate-900 dark:text-amber-100">
              <span aria-hidden="true" className="mr-1.5">🎁</span>
              {card.scratchSecret}
            </div>
          </ScratchReveal>
        )}
        {isQuestion && card.scratchSecret && isOverlay && (
          <div className="mt-2 sm:mt-4 rounded-2xl border-2 border-amber-300/80 dark:border-amber-600/40 bg-amber-50/80 dark:bg-amber-950/30 p-3 text-center text-xs font-bold text-amber-800 dark:text-amber-200">
            ✨ স্ক্র্যাচ ট্রিক
          </div>
        )}

        {/* Exam Tip Box (shown outside ScratchReveal only for non-scratch note/trick cards) */}
        {!isQuestion && !card.scratchSecret && card.explanation && (
          <div className="mt-2 sm:mt-6 flex items-start gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-slate-50/95 dark:bg-slate-800/65 border border-slate-200/75 dark:border-slate-700/60 px-2.5 sm:px-5 py-1.5 sm:py-4 text-[12px] sm:text-[16px] leading-[1.45] sm:leading-[1.8] text-slate-600 dark:text-slate-300 select-text">
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-sm sm:text-xl leading-none">
              {tipEmoji}
            </span>
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-100">
                টিপস:{' '}
              </span>
              {card.explanation}
            </div>
          </div>
        )}

        {/* Push footer metadata cleanly to bottom of card */}
        <div className="mt-auto pt-1.5 sm:pt-6 flex items-center justify-between gap-1.5 text-[10px] sm:text-[13px] text-slate-500 dark:text-slate-400">
          <span className="truncate">
            <strong className="font-semibold text-slate-600 dark:text-slate-300">পরীক্ষা:</strong>{' '}
            {card.exams}
          </span>
          <span className="inline-flex items-center gap-1 font-medium shrink-0">
            <Layers className="h-3 w-3 sm:h-4 sm:w-4 text-indigo-500" />
            {positionLabel}
          </span>
        </div>
      </div>

      {/* Attached In-Card Bottom Action Bar (Prev · Desktop Shuffle · Next) */}
      <div className="shrink-0 border-t border-slate-100 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/95 px-2.5 py-2 sm:px-8 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onPrev}
            tabIndex={isOverlay ? -1 : undefined}
            aria-label="আগের কার্ড"
            title="আগের কার্ড (←)"
            className="inline-flex h-9.5 sm:h-12 items-center justify-center gap-1.5 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 sm:px-4 text-sm font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">আগের</span>
          </button>

          <button
            type="button"
            onClick={onShuffle}
            tabIndex={isOverlay ? -1 : undefined}
            aria-label="কার্ড শাফেল করুন"
            title="এলোমেলো করুন (S)"
            className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-xs hover:bg-indigo-50 dark:hover:bg-slate-700 active:scale-95 transition-all"
          >
            <Shuffle className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onDismissNext}
            tabIndex={isOverlay ? -1 : undefined}
            className={`flex h-9.5 sm:h-12 flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-gradient-to-r ${subject.headerGradient} px-3.5 sm:px-6 text-[13.5px] sm:text-[15.5px] font-extrabold text-white shadow-lg shadow-slate-900/15 hover:brightness-105 active:scale-[0.98] transition-all`}
          >
            <span className="truncate">পড়া শেষ · পরের কার্ড</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </>
  );
}

export function StudyCardView({
  card,
  upcomingCards,
  bundleRemaining,
  positionLabel,
  isRead,
  isBookmarked,
  bookmarkedCount = 0,
  cardMotion,
  exitingCard,
  sparkSignal,
  onToggleRead,
  onToggleBookmark,
  onDismissNext,
  onPrev,
  onShuffle,
  onAnswerFeedback,
  onScratchTick,
  onScratchReveal,
}: StudyCardViewProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showSparks, setShowSparks] = useState(false);
  const pointerStart = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    setSelectedOption(null);
    setShowAnswer(false);
    setDragX(0);
    setIsDragging(false);
  }, [card.id]);

  useEffect(() => {
    if (sparkSignal === 0) return;
    setShowSparks(true);
    const timer = window.setTimeout(() => setShowSparks(false), 620);
    return () => window.clearTimeout(timer);
  }, [sparkSignal]);

  const subject = SUBJECT_MAP[card.subject];

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea, canvas, [data-scratch-zone="true"]')) {
      return;
    }
    pointerStart.current = { x: e.clientX, y: e.clientY, active: true };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!pointerStart.current.active) return;
    const dx = e.clientX - pointerStart.current.x;
    const dy = e.clientY - pointerStart.current.y;
    if (Math.abs(dy) > Math.abs(dx) * 1.4 && Math.abs(dx) < 22) {
      return;
    }
    setDragX(Math.max(-180, Math.min(180, dx)));
  };

  const handlePointerUp = () => {
    if (!pointerStart.current.active) return;
    pointerStart.current.active = false;
    setIsDragging(false);
    if (dragX <= -72) {
      setDragX(0);
      onDismissNext('left', { selectedOption, showAnswer });
      return;
    }
    if (dragX >= 72) {
      setDragX(0);
      onPrev();
      return;
    }
    setDragX(0);
  };

  const handleSelectOption = (idx: number) => {
    const firstPick = selectedOption !== idx;
    setSelectedOption(idx);
    setShowAnswer(true);
    if (firstPick) {
      onAnswerFeedback(idx === card.answerIndex);
    }
  };

  // Peeking static stack cards underneath — NEVER move, scale, or animate
  const backCard1 = upcomingCards[0];
  const backCard2 = upcomingCards[1];
  const backCard3 = upcomingCards[2];
  const backMeta1 = backCard1 ? SUBJECT_MAP[backCard1.subject] : subject;
  const backMeta2 = backCard2 ? SUBJECT_MAP[backCard2.subject] : subject;
  const backMeta3 = backCard3 ? SUBJECT_MAP[backCard3.subject] : subject;

  const dragRotate = isDragging ? dragX * 0.045 : 0;
  const showNextHint = dragX <= -36;
  const showPrevHint = dragX >= 36;

  const baseMotionClass =
    cardMotion === 'enter-left'
      ? 'top-card-enter-left'
      : cardMotion === 'shuffle'
        ? 'top-card-shuffle-in'
        : '';

  const exitAnimClass = exitingCard
    ? exitingCard.style === 'peel'
      ? 'top-card-peel-x'
      : exitingCard.style === 'left'
        ? 'top-card-exit-left'
        : 'top-card-exit-right'
    : '';

  return (
    <div className="relative flex-1 min-h-0 flex flex-col pt-0.5 pb-2.5 lg:pb-12 lg:block select-none">
      {/* Subtle spark burst near the top-right dismiss button */}
      {showSparks && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-12 top-12 z-30"
        >
          {DECK_SPARKS.map((sp, i) => (
            <span
              key={`${sparkSignal}-${i}`}
              className={`absolute rounded-full spark-particle ${sp.size}`}
              style={
                {
                  backgroundColor: sp.color,
                  '--tx': sp.tx,
                  '--ty': sp.ty,
                  '--rot': sp.rot,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Rich fanned colorful card bundle — fills remaining mobile viewport height so Next button is ALWAYS visible */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        {/* Layer 4 (deepest peeking card — desktop only) */}
        {bundleRemaining > 3 && (
          <div
            aria-hidden="true"
            className={`hidden sm:block absolute inset-x-6 -bottom-7 top-7 rounded-[28px] border shadow-sm rotate-[2.2deg] ${backMeta3.bundleBg} ${backMeta3.bundleBorder}`}
          />
        )}

        {/* Layer 3 (completely stationary) */}
        {bundleRemaining > 2 && (
          <div
            aria-hidden="true"
            className={`absolute inset-x-2.5 sm:inset-x-4 -bottom-2 sm:-bottom-5 top-2 sm:top-5 rounded-[20px] sm:rounded-[28px] border shadow-md -rotate-[1deg] sm:-rotate-[1.7deg] ${backMeta2.bundleBg} ${backMeta2.bundleBorder}`}
          />
        )}

        {/* Layer 2 (next card peeking with title — completely stationary) */}
        {bundleRemaining > 1 && backCard1 && (
          <div
            aria-hidden="true"
            className={`absolute inset-x-1 sm:inset-x-2 -bottom-1 sm:-bottom-2.5 top-1 sm:top-2.5 rounded-[20px] sm:rounded-[28px] border overflow-hidden shadow-lg rotate-[0.45deg] sm:rotate-[0.9deg] ${backMeta1.bundleBg} ${backMeta1.bundleBorder}`}
          >
            <div className={`h-1.5 sm:h-2 w-full bg-gradient-to-r ${backMeta1.headerGradient} opacity-80`} />
            <div className="hidden sm:flex items-end justify-between h-full px-5 pb-1.5 text-[11px] font-medium text-slate-600/80 dark:text-slate-300/70">
              <span className="truncate">পরের কার্ড: {backCard1.title}</span>
              <span className="shrink-0 ml-2 font-display">
                আরও {toBengaliDigits(bundleRemaining - 1)}টি
              </span>
            </div>
          </div>
        )}

        {/* Active Card — locked flex-1 min-h-0 on mobile so FULL card + Next button fit 100% on every phone! */}
        <article
          key="active-card"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={
            isDragging || dragX !== 0
              ? {
                  transform: `perspective(1400px) translate3d(${dragX}px, ${-Math.abs(dragX) * 0.05}px, 0) rotateZ(${dragRotate}deg)`,
                  transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }
              : undefined
          }
          className={`relative z-10 flex flex-1 min-h-0 lg:min-h-[500px] lg:flex-none flex-col overflow-hidden rounded-[20px] sm:rounded-[32px] border border-white/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-[0_20px_50px_-22px_rgba(30,41,59,0.26)] dark:shadow-[0_26px_64px_-24px_rgba(0,0,0,0.75)] touch-pan-y ${
            baseMotionClass || isDragging ? 'will-change-transform' : ''
          } ${baseMotionClass}`}
        >
          <CardFace
            card={card}
            positionLabel={positionLabel}
            isRead={isRead}
            isBookmarked={isBookmarked}
            bookmarkedCount={bookmarkedCount}
            selectedOption={selectedOption}
            showAnswer={showAnswer}
            showNextHint={showNextHint}
            showPrevHint={showPrevHint}
            onSelectOption={handleSelectOption}
            onRevealAnswer={() => setShowAnswer(true)}
            onToggleBookmark={onToggleBookmark}
            onToggleRead={onToggleRead}
            onDismissX={() => onDismissNext('peel', { selectedOption, showAnswer })}
            onDismissNext={() => onDismissNext('right', { selectedOption, showAnswer })}
            onPrev={onPrev}
            onShuffle={onShuffle}
            onScratchTick={onScratchTick}
            onScratchReveal={onScratchReveal}
          />
        </article>

        {/* Exiting Top Card Overlay (ONLY this single top card glides/peels off!) */}
        {exitingCard && (
          <div
            key={`exit-${exitingCard.key}`}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-20 flex flex-col overflow-hidden rounded-[28px] sm:rounded-[32px] border border-white/95 dark:border-slate-700/90 bg-white dark:bg-slate-900 shadow-[0_32px_70px_-20px_rgba(15,23,42,0.38)] dark:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.85)] will-change-transform ${exitAnimClass}`}
          >
            <CardFace
              card={exitingCard.card}
              positionLabel={exitingCard.positionLabel}
              isRead={exitingCard.isRead}
              isBookmarked={exitingCard.isBookmarked}
              selectedOption={exitingCard.selectedOption}
              showAnswer={exitingCard.showAnswer}
              isOverlay
            />
          </div>
        )}
      </div>
    </div>
  );
}
