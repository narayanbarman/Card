import { useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Flame,
  Lock,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { toBengaliDigits } from '../types/card';
import { DAILY_GOAL, MILESTONE_STAGES, getStageProgress } from '../utils/milestones';

interface ProgressBarProps {
  readCount: number;
  totalCount: number;
  todayCount: number;
  streakDays: number;
  bookmarkedCount: number;
  activeLabel: string;
  activeRead: number;
  activeTotal: number;
  popSignal: number;
  onOpenBookmarks: () => void;
}

const BAR_SPARKS = [
  { tx: '-18px', ty: '-22px', rot: '-25deg', bg: '#fbbf24' },
  { tx: '0px', ty: '-28px', rot: '10deg', bg: '#ec4899' },
  { tx: '20px', ty: '-20px', rot: '35deg', bg: '#22d3ee' },
  { tx: '-26px', ty: '-8px', rot: '-50deg', bg: '#34d399' },
  { tx: '26px', ty: '-8px', rot: '50deg', bg: '#a855f7' },
];

export function ProgressBar({
  readCount,
  totalCount,
  todayCount,
  streakDays,
  bookmarkedCount,
  activeLabel,
  activeRead,
  activeTotal,
  popSignal,
  onOpenBookmarks,
}: ProgressBarProps) {
  const [pulseKey, setPulseKey] = useState(0);
  const [showPlusOne, setShowPlusOne] = useState(false);
  const [showTrail, setShowTrail] = useState(false);

  useEffect(() => {
    if (popSignal === 0) return;
    setPulseKey(popSignal);
    setShowPlusOne(true);
    const timer = window.setTimeout(() => setShowPlusOne(false), 740);
    return () => window.clearTimeout(timer);
  }, [popSignal]);

  const stage = getStageProgress(readCount, totalCount);
  const displayStagePct = Math.round(stage.stagePct);
  const dailyPct = Math.min(100, (todayCount / DAILY_GOAL) * 100);
  const dailyDone = todayCount >= DAILY_GOAL;
  const activePct = activeTotal > 0 ? Math.min(100, (activeRead / activeTotal) * 100) : 0;

  const ringRadius = 24;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - stage.stagePct / 100);

  return (
    <section
      aria-label="পড়ার অগ্রগতি ও মাইলস্টোন"
      key={pulseKey > 0 ? `bar-${pulseKey}` : 'bar-init'}
      className={`relative z-20 shrink-0 rounded-2xl sm:rounded-3xl border border-white/85 dark:border-slate-800/85 bg-white/90 dark:bg-slate-900/88 backdrop-blur-md shadow-[0_12px_32px_-18px_rgba(79,70,229,0.28)] dark:shadow-[0_18px_45px_-20px_rgba(0,0,0,0.65)] px-2.5 py-1.5 sm:px-5 sm:py-4 ${
        pulseKey > 0 ? 'animate-bar-pop' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl sm:rounded-t-3xl bg-gradient-to-r ${stage.currentStage.accent} progress-gradient-live`}
      />

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Stage-based circular SVG ring — compact on mobile, full on desktop */}
        <div className="relative h-9 w-9 sm:h-16 sm:w-16 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="h-9 w-9 sm:h-16 sm:w-16 -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="lakshyaStageRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="40%" stopColor="#ec4899" />
                <stop offset="75%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <circle
              cx="30"
              cy="30"
              r={ringRadius}
              strokeWidth="6"
              className="fill-none stroke-slate-200/85 dark:stroke-slate-800"
            />
            <circle
              cx="30"
              cy="30"
              r={ringRadius}
              strokeWidth="6"
              strokeLinecap="round"
              stroke="url(#lakshyaStageRingGrad)"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              className="fill-none transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </svg>
          <div className="absolute flex flex-col items-center leading-none">
            <span className="text-[13px] sm:text-base leading-none sm:mb-0.5" aria-hidden="true">
              {stage.currentStage.emoji}
            </span>
            <span className="hidden sm:block font-display text-[11px] font-extrabold text-slate-900 dark:text-white">
              {toBengaliDigits(displayStagePct)}%
            </span>
          </div>
          {showPlusOne && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-0 font-display text-xs sm:text-sm font-extrabold text-emerald-600 dark:text-emerald-400 animate-plus-one"
            >
              +১
            </span>
          )}
        </div>

        {/* Milestone Stage Headline + Exciting Bar */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-display text-[12.5px] sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                ধাপ {toBengaliDigits(stage.stageNumber)}: {stage.currentStage.badge}
              </span>
              <span className="text-[10.5px] font-display font-extrabold text-indigo-600 dark:text-indigo-300 sm:hidden shrink-0">
                {toBengaliDigits(displayStagePct)}%
              </span>
              <span className="hidden sm:inline-block text-slate-300 dark:text-slate-600">·</span>
              <span className="hidden sm:inline-block text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                {stage.allDone
                  ? 'সব মাইলস্টোন জয়!'
                  : `আর মাত্র ${toBengaliDigits(stage.toNext)}টি কার্ডে পুরস্কার`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold shrink-0">
              <button
                type="button"
                onClick={onOpenBookmarks}
                className="hidden sm:inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-500/15 transition-colors"
                title="সেভ করা কার্ড দেখুন"
              >
                <Bookmark className="h-3.5 w-3.5" fill={bookmarkedCount > 0 ? 'currentColor' : 'none'} />
                <span>সেভ {toBengaliDigits(bookmarkedCount)}</span>
              </button>
              <span className="inline-flex items-center gap-0.5 text-orange-600 dark:text-orange-300">
                <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                {toBengaliDigits(Math.max(1, streakDays))} দিন
              </span>
            </div>
          </div>

          {/* Main thick bar tracks the CURRENT milestone stage so progress ALWAYS feels fast & rewarding */}
          <div className="relative mt-1 sm:mt-2">
            <div className="relative h-2 sm:h-4 w-full overflow-hidden rounded-full bg-slate-200/85 dark:bg-slate-800/90 shadow-inner">
              <div
                className={`relative h-full rounded-full bg-gradient-to-r ${stage.currentStage.accent} progress-gradient-live progress-wave transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                style={{ width: `${Math.max(stage.stageRead > 0 ? 5 : 0, stage.stagePct)}%` }}
              >
                {stage.stagePct > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0.5 top-1/2 -translate-y-1/2 h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"
                  />
                )}
              </div>

              {[25, 50, 75].map((mark) => (
                <span
                  key={mark}
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-px bg-white/55 dark:bg-slate-900/55"
                  style={{ left: `${mark}%` }}
                />
              ))}
            </div>

            {showPlusOne && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 z-10"
                style={{ left: `${Math.min(96, Math.max(6, stage.stagePct))}%` }}
              >
                {BAR_SPARKS.map((sp, i) => (
                  <span
                    key={i}
                    className="absolute h-2 w-2 rounded-sm spark-particle"
                    style={
                      {
                        backgroundColor: sp.bg,
                        '--tx': sp.tx,
                        '--ty': sp.ty,
                        '--rot': sp.rot,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sub-row: Daily Goal mini bar + Overall Deck + Toggle Trophy Trail */}
          <div className="mt-1 sm:mt-2 flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                <span>
                  আজ {toBengaliDigits(todayCount)}/{toBengaliDigits(DAILY_GOAL)}
                </span>
                <span className="inline-block h-1.5 w-9 sm:w-12 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <span
                    className={`block h-full rounded-full transition-[width] duration-500 ${
                      dailyDone
                        ? 'bg-emerald-500'
                        : 'bg-gradient-to-r from-amber-400 to-orange-500'
                    }`}
                    style={{ width: `${dailyPct}%` }}
                  />
                </span>
                {dailyDone && <span className="text-emerald-600 dark:text-emerald-400">✓</span>}
              </span>

              <span className="text-slate-300 dark:text-slate-600">·</span>

              <span className="text-slate-500 dark:text-slate-400 truncate">
                মোট{' '}
                <strong className="font-semibold text-slate-700 dark:text-slate-200">
                  {toBengaliDigits(readCount)}/{toBengaliDigits(totalCount)}
                </strong>
                <span className="hidden sm:inline">
                  {' '}
                  · {activeLabel} ({toBengaliDigits(Math.round(activePct))}%)
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowTrail((v) => !v)}
              className="inline-flex items-center gap-0.5 sm:gap-1 font-bold text-indigo-600 dark:text-indigo-300 hover:underline shrink-0"
            >
              <Trophy className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-500" />
              <span className="hidden sm:inline">মাইলস্টোন </span>
              ({toBengaliDigits(stage.unlockedCount)}/{toBengaliDigits(MILESTONE_STAGES.length)})
              {showTrail ? <ChevronUp className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> : <ChevronDown className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Trophy Milestone Trail (floating popover on mobile so card stays locked in screen!) */}
      {showTrail && (
        <div className="absolute inset-x-0 top-full mt-1.5 z-40 rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl p-3 shadow-2xl sm:static sm:mt-3.5 sm:rounded-none sm:border-0 sm:border-t sm:border-slate-100 sm:dark:border-slate-800 sm:bg-transparent sm:p-0 sm:pt-3 sm:shadow-none">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-display font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              মাইলস্টোন পুরস্কার তালিকা (১৬টি ধাপ)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {toBengaliDigits(readCount)} / {toBengaliDigits(totalCount)}
              </span>
              <button
                type="button"
                onClick={() => setShowTrail(false)}
                aria-label="তালিকা বন্ধ করুন"
                className="sm:hidden flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {MILESTONE_STAGES.map((m, i) => {
              const unlocked = readCount >= m.target;
              const isCurrent = !stage.allDone && i === stage.stageIndex;
              return (
                <div
                  key={m.target}
                  className={`shrink-0 w-[94px] rounded-2xl border p-2 text-center transition-all ${
                    unlocked
                      ? `bg-gradient-to-br ${m.accent} text-white border-transparent shadow-sm`
                      : isCurrent
                        ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-300 dark:border-indigo-500/50 text-slate-800 dark:text-white'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70 text-slate-400 dark:text-slate-500'
                  }`}
                >
                  <div className="text-lg leading-none flex items-center justify-center h-6">
                    {unlocked ? m.emoji : isCurrent ? m.emoji : <Lock className="h-3.5 w-3.5" />}
                  </div>
                  <div className="mt-1 font-display text-xs font-extrabold leading-tight">
                    {toBengaliDigits(m.target)}
                  </div>
                  <div
                    className={`text-[10px] font-medium truncate mt-0.5 ${
                      unlocked ? 'text-white/95' : isCurrent ? 'text-indigo-700 dark:text-indigo-300' : ''
                    }`}
                  >
                    {m.badge}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
