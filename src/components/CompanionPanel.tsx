import { useState } from 'react';
import {
  BookOpenCheck,
  Bookmark,
  Filter,
  Layers,
  RotateCcw,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CardKind, SUBJECTS, SubjectId, toBengaliDigits } from '../types/card';
import { SUBJECT_EMOJI } from '../utils/cardEmoji';

export type FilterMode = 'all' | 'unread' | 'read' | 'bookmarked';
export type KindFilter = 'all' | CardKind | 'scratch';

interface CompanionPanelProps {
  selectedSubject: SubjectId | 'all';
  onSelectSubject: (subject: SubjectId | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filterMode: FilterMode;
  onFilterModeChange: (mode: FilterMode) => void;
  kindFilter: KindFilter;
  onKindFilterChange: (kind: KindFilter) => void;
  kindCounts: Record<CardKind, number>;
  scratchCount: number;
  readBySubject: Record<string, number>;
  totalBySubject: Record<string, number>;
  totalRead: number;
  totalCards: number;
  bookmarkedCount: number;
  autoMarkRead: boolean;
  onToggleAutoMark: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onJumpToCard: (cardId: number) => void;
  onOpenBookmarks: () => void;
  onResetProgress: () => void;
  onCloseMobile?: () => void;
}

const FILTER_OPTIONS: { id: FilterMode; label: string }[] = [
  { id: 'all', label: 'সব' },
  { id: 'unread', label: 'অপঠিত' },
  { id: 'read', label: 'পড়া' },
  { id: 'bookmarked', label: 'সেভ করা' },
];

const KIND_OPTIONS: { id: KindFilter; label: string; emoji: string }[] = [
  { id: 'all', label: 'সব', emoji: '📚' },
  { id: 'note', label: 'নোট', emoji: '📝' },
  { id: 'trick', label: 'ট্রিক', emoji: '⚡' },
  { id: 'question', label: 'MCQ', emoji: '❓' },
  { id: 'scratch', label: 'স্ক্র্যাচ', emoji: '🎁' },
];

export function CompanionPanel({
  selectedSubject,
  onSelectSubject,
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterModeChange,
  kindFilter,
  onKindFilterChange,
  kindCounts,
  scratchCount,
  readBySubject,
  totalBySubject,
  totalRead,
  totalCards,
  bookmarkedCount,
  autoMarkRead,
  onToggleAutoMark,
  soundEnabled,
  onToggleSound,
  onJumpToCard,
  onOpenBookmarks,
  onResetProgress,
  onCloseMobile,
}: CompanionPanelProps) {
  const [jumpValue, setJumpValue] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    // Convert Bengali digits to ASCII if user typed Bengali numerals
    const normalized = jumpValue.replace(/[০-৯]/g, (d) =>
      String('০১২৩৪৫৬৭৮৯'.indexOf(d))
    );
    const num = parseInt(normalized, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= totalCards) {
      onJumpToCard(num);
      setJumpValue('');
      onCloseMobile?.();
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Search & Jump */}
      <div className="rounded-3xl border border-white/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/85 backdrop-blur-md p-4 shadow-[0_12px_35px_-20px_rgba(30,41,59,0.2)] space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`${toBengaliDigits(totalCards)}টি নোট, প্রশ্ন বা ট্রিক খুঁজুন...`}
            className="w-full h-11 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 pl-10 pr-9 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="খোঁজা মুছুন"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter chips */}
        <div>
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <Filter className="h-3 w-3" />
            কার্ড ফিল্টার
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {FILTER_OPTIONS.map((opt) => {
              const active = filterMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onFilterModeChange(opt.id)}
                  className={`h-9 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm shadow-indigo-500/25'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Card type filter (Notes vs Tricks vs MCQs vs Scratch) */}
          <div className="mt-2 grid grid-cols-5 gap-1">
            {KIND_OPTIONS.map((opt) => {
              const active = kindFilter === opt.id;
              const count =
                opt.id === 'all'
                  ? totalCards
                  : opt.id === 'scratch'
                    ? scratchCount
                    : kindCounts[opt.id] ?? 0;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onKindFilterChange(opt.id)}
                  className={`rounded-xl py-1.5 px-0.5 text-center transition-all active:scale-95 ${
                    active
                      ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/60'
                  }`}
                >
                  <div className="text-[10.5px] font-bold leading-tight">
                    <span aria-hidden="true" className="block text-xs leading-none mb-0.5">
                      {opt.emoji}
                    </span>
                    {opt.label}
                  </div>
                  <div
                    className={`text-[9.5px] font-medium leading-tight mt-0.5 ${
                      active ? 'text-white/90' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {toBengaliDigits(count)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Open Saved Cards Vault button */}
        <button
          type="button"
          onClick={() => {
            onOpenBookmarks();
            onCloseMobile?.();
          }}
          className="flex w-full items-center justify-between gap-2 rounded-2xl border border-amber-200/90 dark:border-amber-600/40 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-500/12 dark:to-orange-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-800 dark:text-amber-200 hover:brightness-97 active:scale-[0.99] transition-all"
        >
          <span className="inline-flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-amber-500" fill={bookmarkedCount > 0 ? 'currentColor' : 'none'} />
            সেভ করা কার্ড তালিকা দেখুন
          </span>
          <span className="rounded-full bg-amber-200/80 dark:bg-amber-500/25 px-2 py-0.5 text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
            {toBengaliDigits(bookmarkedCount)}
          </span>
        </button>

        {/* Jump to card # */}
        <form onSubmit={handleJump} className="flex items-center gap-2 pt-0.5">
          <input
            type="text"
            inputMode="numeric"
            value={jumpValue}
            onChange={(e) => setJumpValue(e.target.value)}
            placeholder={`কার্ড নম্বর (১–${toBengaliDigits(totalCards)})`}
            className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 px-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
          />
          <button
            type="submit"
            className="h-10 shrink-0 rounded-xl bg-slate-900 dark:bg-white px-4 text-xs font-bold text-white dark:text-slate-900 hover:opacity-90 active:scale-95 transition-all"
          >
            যান
          </button>
        </form>
      </div>

      {/* Subject List with colorful animated mini bars */}
      <div className="rounded-3xl border border-white/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/85 backdrop-blur-md p-4 shadow-[0_12px_35px_-20px_rgba(30,41,59,0.2)]">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-indigo-500" />
            বিষয়সমূহ (১০টি ডেক)
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
            <Bookmark className="h-3.5 w-3.5 text-amber-500" />
            {toBengaliDigits(bookmarkedCount)}টি সেভ
          </span>
        </div>

        <div className="space-y-1.5">
          {/* All cards deck */}
          <button
            type="button"
            onClick={() => {
              onSelectSubject('all');
              onCloseMobile?.();
            }}
            className={`w-full rounded-2xl px-3 py-2.5 text-left transition-all ${
              selectedSubject === 'all'
                ? 'bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-500/20 dark:via-purple-500/15 dark:to-pink-500/15 ring-1 ring-indigo-300 dark:ring-indigo-500/40'
                : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-bold text-slate-900 dark:text-white">
                সকল বিষয় একসাথে
              </span>
              <span className="font-display text-xs font-semibold text-slate-500 dark:text-slate-400">
                {toBengaliDigits(totalRead)}/{toBengaliDigits(totalCards)}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-indigo-600 transition-[width] duration-500"
                style={{ width: `${totalCards > 0 ? (totalRead / totalCards) * 100 : 0}%` }}
              />
            </div>
          </button>

          {SUBJECTS.map((subj) => {
            const read = readBySubject[subj.id] ?? 0;
            const total = totalBySubject[subj.id] ?? 0;
            const pct = total > 0 ? (read / total) * 100 : 0;
            const active = selectedSubject === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  onSelectSubject(subj.id);
                  onCloseMobile?.();
                }}
                className={`w-full rounded-2xl px-3 py-2 text-left transition-all ${
                  active
                    ? `${subj.softBg} ring-1 ${subj.bundleBorder}`
                    : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[13px]">
                  <span className="flex items-center gap-2 min-w-0">
                    <span aria-hidden="true" className="text-sm shrink-0">
                      {SUBJECT_EMOJI[subj.id]}
                    </span>
                    <span className="truncate font-semibold text-slate-800 dark:text-slate-100">
                      {subj.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-display text-xs font-medium text-slate-500 dark:text-slate-400">
                    {toBengaliDigits(read)}/{toBengaliDigits(total)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${subj.accentBar} transition-[width] duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Settings & Safe Reset */}
      <div className="rounded-3xl border border-white/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/85 backdrop-blur-md p-4 shadow-[0_12px_35px_-20px_rgba(30,41,59,0.2)] space-y-3">
        <button
          type="button"
          onClick={onToggleAutoMark}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span className="flex items-start gap-2.5">
            <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 font-medium">
              কেটে পরের কার্ডে গেলে স্বয়ংক্রিয়ভাবে পড়া চিহ্নিত করুন
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
              autoMarkRead ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                autoMarkRead ? 'translate-x-5.5' : 'translate-x-0.5'
              }`}
            />
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="flex w-full items-center justify-between gap-3 text-left border-t border-slate-100 dark:border-slate-800 pt-3"
        >
          <span className="flex items-start gap-2.5">
            {soundEnabled ? (
              <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
            ) : (
              <VolumeX className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            )}
            <span className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 font-medium">
              কার্ড ও উত্তরের সাউন্ড ইফেক্ট চালু রাখুন
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
              soundEnabled ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                soundEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
              }`}
            />
          </span>
        </button>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-2.5">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              অগ্রগতি রিসেট করুন
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-center text-xs font-medium text-rose-700 dark:text-rose-300">
                সব পড়া ও সেভ করা তথ্য মুছে ফেলতে চান?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  না, থাক
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="h-9 rounded-xl bg-rose-600 text-xs font-bold text-white hover:bg-rose-700"
                >
                  হ্যাঁ, মুছুন
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
