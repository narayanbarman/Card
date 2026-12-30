export interface MilestoneStage {
  target: number;
  title: string;
  badge: string;
  emoji: string;
  accent: string;
}

export const MILESTONE_STAGES: MilestoneStage[] = [
  { target: 10, title: 'প্রথম চমক', badge: 'শুরু যোদ্ধা', emoji: '✨', accent: 'from-amber-400 to-orange-500' },
  { target: 25, title: 'ছন্দ তৈরি', badge: 'দ্রুত পাঠক', emoji: '🔥', accent: 'from-orange-400 to-rose-500' },
  { target: 50, title: 'অর্ধশতক!', badge: 'নিয়মিত তারকা', emoji: '⭐', accent: 'from-pink-500 to-rose-500' },
  { target: 100, title: 'শতক জয়', badge: 'সেঞ্চুরিয়ান', emoji: '💯', accent: 'from-rose-500 to-fuchsia-500' },
  { target: 175, title: 'গতিশীল প্রস্তুতি', badge: 'এগিয়ে থাকা', emoji: '🚀', accent: 'from-fuchsia-500 to-purple-500' },
  { target: 250, title: 'শক্ত ভিত্তি', badge: 'সাহসী শিক্ষার্থী', emoji: '🛡️', accent: 'from-purple-500 to-indigo-500' },
  { target: 400, title: 'জ্ঞান সংগ্রহ', badge: 'তথ্য ভাণ্ডার', emoji: '📚', accent: 'from-indigo-500 to-blue-500' },
  { target: 600, title: 'অটল লক্ষ্য', badge: 'পরিশ্রমী মন', emoji: '🎯', accent: 'from-blue-500 to-cyan-500' },
  { target: 850, title: 'উজ্জ্বল অগ্রগতি', badge: 'উজ্জ্বল নক্ষত্র', emoji: '🌟', accent: 'from-cyan-500 to-teal-500' },
  { target: 1150, title: 'হাজার পার!', badge: 'ব্রোঞ্জ যোদ্ধা', emoji: '🥉', accent: 'from-amber-600 to-orange-500' },
  { target: 1500, title: 'দক্ষতার শিখরে', badge: 'দক্ষ পরীক্ষার্থী', emoji: '⚡', accent: 'from-emerald-500 to-teal-500' },
  { target: 1950, title: 'রৌপ্য সীমা', badge: 'সিলভার যোদ্ধা', emoji: '🥈', accent: 'from-slate-400 to-indigo-500' },
  { target: 2500, title: 'অর্ধেক পথ জয়!', badge: 'হাফ-ওয়ে কিং', emoji: '👑', accent: 'from-violet-500 to-fuchsia-500' },
  { target: 3200, title: 'স্বর্ণ প্রস্তুতি', badge: 'গোল্ড চ্যাম্পিয়ন', emoji: '🥇', accent: 'from-amber-400 to-yellow-500' },
  { target: 4000, title: 'চূড়ান্ত পর্ব', badge: 'মহাযোদ্ধা', emoji: '💎', accent: 'from-sky-500 to-indigo-600' },
  { target: 5000, title: 'সম্পূর্ণ ৫০০০!', badge: 'গ্র্যান্ড মাস্টার', emoji: '🏆', accent: 'from-emerald-500 via-teal-500 to-amber-500' },
];

export const MILESTONE_TARGET_SET = new Set(MILESTONE_STAGES.map((m) => m.target));

export const DAILY_GOAL = 20;

export interface StageProgressInfo {
  stageIndex: number;
  stageNumber: number;
  prevTarget: number;
  currentStage: MilestoneStage;
  stageRead: number;
  stageSpan: number;
  stagePct: number;
  toNext: number;
  unlockedCount: number;
  allDone: boolean;
  overallPct: number;
}

export function getStageProgress(readCount: number, totalCount: number): StageProgressInfo {
  const safeTotal = Math.max(1, totalCount);
  const overallPct = Math.min(100, (readCount / safeTotal) * 100);

  let stageIndex = MILESTONE_STAGES.findIndex((m) => readCount < m.target);
  if (stageIndex === -1 || readCount >= totalCount) {
    const last = MILESTONE_STAGES[MILESTONE_STAGES.length - 1];
    const prevTarget = MILESTONE_STAGES[MILESTONE_STAGES.length - 2].target;
    return {
      stageIndex: MILESTONE_STAGES.length - 1,
      stageNumber: MILESTONE_STAGES.length,
      prevTarget,
      currentStage: last,
      stageRead: last.target - prevTarget,
      stageSpan: last.target - prevTarget,
      stagePct: 100,
      toNext: 0,
      unlockedCount: MILESTONE_STAGES.length,
      allDone: true,
      overallPct: 100,
    };
  }

  const currentStage = MILESTONE_STAGES[stageIndex];
  const prevTarget = stageIndex === 0 ? 0 : MILESTONE_STAGES[stageIndex - 1].target;
  const stageSpan = Math.max(1, currentStage.target - prevTarget);
  const stageRead = Math.max(0, readCount - prevTarget);
  const stagePct = Math.min(100, (stageRead / stageSpan) * 100);
  const toNext = Math.max(0, currentStage.target - readCount);

  return {
    stageIndex,
    stageNumber: stageIndex + 1,
    prevTarget,
    currentStage,
    stageRead,
    stageSpan,
    stagePct,
    toNext,
    unlockedCount: stageIndex,
    allDone: false,
    overallPct,
  };
}

export function getMilestoneByTarget(target: number): MilestoneStage | undefined {
  return MILESTONE_STAGES.find((m) => m.target === target);
}
