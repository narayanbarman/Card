import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Play,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { SUBJECTS, SUBJECT_MAP, StudyCard, SubjectId, toBengaliDigits } from '../types/card';
import { SUBJECT_EMOJI, getCardHeroEmoji } from '../utils/cardEmoji';

interface BookmarkVaultProps {
  open: boolean;
  cards: StudyCard[];
  readSet: Set<number>;
  onClose: () => void;
  onJumpToCard: (cardId: number) => void;
  onRemoveBookmark: (cardId: number) => void;
  onStudySavedDeck: () => void;
  onClearAllBookmarks: () => void;
}

export function BookmarkVault({
  open,
  cards,
  readSet,
  onClose,
  onJumpToCard,
  onRemoveBookmark,
  onStudySavedDeck,
  onClearAllBookmarks,
}: BookmarkVaultProps) {
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const visibleCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      if (subjectFilter !== 'all' && c.subject !== subjectFilter) return false;
      if (!q) return true;
      const hay = [c.title, c.topic, c.content, String(c.id), toBengaliDigits(c.id)]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [cards, query, subjectFilter]);

  const savedBySubject = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of cards) {
      map[c.subject] = (map[c.subject] ?? 0) + 1;
    }
    return map;
  }, [cards]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="সেভ করা কার্ডসমূহ"
    >
      <button
        type="button"
        aria-label="বন্ধ করুন"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs"
      />

      <div className="relative z-10 flex h-[90dvh] sm:h-[82dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[24px] sm:rounded-[30px] border border-white/80 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-2xl animate-modal-up">
        {/* Top ribbon */}
        <div className="h-2 w-full shrink-0 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2.5 px-4 py-3.5 sm:px-5 sm:py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300">
              <Bookmark className="h-5 w-5" fill="currentColor" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                সেভ করা কার্ড ({toBengaliDigits(cards.length)})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                পরে দ্রুত রিভিশনের জন্য আপনার বাছাই করা গুরুত্বপূর্ণ নোট ও প্রশ্ন
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="সেভ তালিকা বন্ধ করুন"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Actions bar + search + subject chips */}
        {cards.length > 0 && (
          <div className="shrink-0 space-y-2.5 px-5 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="সেভ করা কার্ডে খুঁজুন..."
                  className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  onStudySavedDeck();
                  onClose();
                }}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 px-4 text-xs font-extrabold text-white shadow-sm hover:brightness-105 active:scale-95 transition-all"
              >
                <Play className="h-3.5 w-3.5" fill="currentColor" />
                বান্ডিলে পড়ুন
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`shrink-0 h-8 rounded-full px-3 text-xs font-bold transition-all ${
                  subjectFilter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                সব ({toBengaliDigits(cards.length)})
              </button>
              {SUBJECTS.filter((s) => (savedBySubject[s.id] ?? 0) > 0).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubjectFilter(s.id)}
                  className={`shrink-0 h-8 rounded-full px-3 text-xs font-bold transition-all flex items-center gap-1 ${
                    subjectFilter === s.id
                      ? `bg-gradient-to-r ${s.headerGradient} text-white`
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span aria-hidden="true">{SUBJECT_EMOJI[s.id]}</span>
                  {s.shortLabel} ({toBengaliDigits(savedBySubject[s.id] ?? 0)})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Saved card list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2.5">
          {cards.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-50 dark:bg-amber-500/15 text-amber-500 mb-3">
                <Bookmark className="h-8 w-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                এখনো কোনো কার্ড সেভ করা হয়নি
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                যেকোনো গুরুত্বপূর্ণ নোট বা প্রশ্নের উপরের{' '}
                <strong className="text-amber-600 dark:text-amber-300">বুকমার্ক</strong>{' '}
                আইকনে চাপ দিলে সেটি এখানে জমা থাকবে।
              </p>
            </div>
          ) : visibleCards.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              এই খোঁজে কোনো সেভ করা কার্ড পাওয়া যায়নি।
            </div>
          ) : (
            visibleCards.map((card) => {
              const subj = SUBJECT_MAP[card.subject];
              const isRead = readSet.has(card.id);
              return (
                <div
                  key={card.id}
                  className="group flex items-start gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/60 p-3.5 hover:border-amber-300 dark:hover:border-amber-500/50 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToCard(card.id);
                      onClose();
                    }}
                    className="flex flex-1 min-w-0 items-start gap-3 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-lg ${subj.softBg} ${subj.bundleBorder}`}
                    >
                      {getCardHeroEmoji(card)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        <span className={`${subj.color} ${subj.darkColor}`}>
                          {subj.shortLabel}
                        </span>
                        <span>·</span>
                        <span className="truncate">{card.topic}</span>
                        <span>·</span>
                        <span className="font-display">#{toBengaliDigits(card.id)}</span>
                        {card.scratchSecret && (
                          <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-300">
                            · <Sparkles className="h-3 w-3" /> স্ক্র্যাচ করে দেখুন
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 font-display text-[15px] font-bold text-slate-900 dark:text-white leading-snug line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-amber-300 transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {card.content}
                      </p>
                      <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium">
                        <span className="text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          কার্ডটি খুলুন
                        </span>
                        {isRead && (
                          <span className="text-emerald-600 dark:text-emerald-400">
                            · পড়া হয়েছে
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(card.id)}
                    aria-label="সেভ তালিকা থেকে সরান"
                    title="সেভ থেকে সরান"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer clear all */}
        {cards.length > 0 && (
          <div className="shrink-0 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 px-5 py-3">
            {!confirmClear ? (
              <>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  সব কার্ড আপনার ডিভাইসে সুরক্ষিত থাকে
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  সব সেভ মুছুন
                </button>
              </>
            ) : (
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  সব {toBengaliDigits(cards.length)}টি সেভ করা কার্ড মুছে ফেলবেন?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="h-8 rounded-lg bg-slate-200 dark:bg-slate-800 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    না
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllBookmarks();
                      setConfirmClear(false);
                    }}
                    className="h-8 rounded-lg bg-rose-600 px-3 text-xs font-bold text-white"
                  >
                    হ্যাঁ, মুছুন
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
