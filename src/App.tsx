import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Moon,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ALL_CARDS, TOTAL_CARDS } from './data';
import { CardKind, SUBJECTS, SUBJECT_MAP, SubjectId, toBengaliDigits } from './types/card';
import { SUBJECT_EMOJI } from './utils/cardEmoji';
import {
  MILESTONE_TARGET_SET,
  MilestoneStage,
  getMilestoneByTarget,
} from './utils/milestones';
import {
  playBookmark,
  playCardPrev,
  playCardSwipe,
  playCorrect,
  playMilestone,
  playReadTick,
  playScratchReveal,
  playScratchTick,
  playShuffle,
  playWrong,
} from './utils/soundEffects';
import { ProgressBar } from './components/ProgressBar';
import {
  CardMotion,
  DismissStyle,
  ExitingCardSnapshot,
  StudyCardView,
} from './components/StudyCardView';
import { CompanionPanel, FilterMode, KindFilter } from './components/CompanionPanel';
import { BookmarkVault } from './components/BookmarkVault';

const STORAGE_KEY = 'lakshya_deck_bn_v2';

interface PersistedState {
  readIds: number[];
  bookmarkedIds: number[];
  todayDate: string;
  todayCount: number;
  streakDays: number;
  lastStudyDate: string;
  lastCardId: number;
  autoMarkRead: boolean;
  soundEnabled: boolean;
  darkMode: boolean;
}

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function nextStreakValues(
  prevLastDate: string,
  prevStreak: number,
  todayKey: string
): { streakDays: number; lastStudyDate: string } {
  if (prevLastDate === todayKey) {
    return { streakDays: Math.max(1, prevStreak), lastStudyDate: todayKey };
  }
  if (prevLastDate === getYesterdayKey()) {
    return { streakDays: Math.max(1, prevStreak) + 1, lastStudyDate: todayKey };
  }
  return { streakDays: 1, lastStudyDate: todayKey };
}

function loadState(): PersistedState {
  const todayKey = getTodayKey();
  const fallback: PersistedState = {
    readIds: [],
    bookmarkedIds: [],
    todayDate: todayKey,
    todayCount: 0,
    streakDays: 1,
    lastStudyDate: todayKey,
    lastCardId: 1,
    autoMarkRead: true,
    soundEnabled: true,
    darkMode: false,
  };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const savedStreak =
      typeof parsed.streakDays === 'number' && parsed.streakDays >= 1 ? parsed.streakDays : 1;
    const savedLastDate =
      typeof parsed.lastStudyDate === 'string' && parsed.lastStudyDate
        ? parsed.lastStudyDate
        : todayKey;
    return {
      readIds: Array.isArray(parsed.readIds)
        ? parsed.readIds.filter((id) => typeof id === 'number' && id >= 1 && id <= TOTAL_CARDS)
        : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds.filter((id) => typeof id === 'number' && id >= 1 && id <= TOTAL_CARDS)
        : [],
      todayDate: todayKey,
      todayCount: parsed.todayDate === todayKey && typeof parsed.todayCount === 'number' ? parsed.todayCount : 0,
      streakDays:
        savedLastDate === todayKey || savedLastDate === getYesterdayKey() ? savedStreak : 1,
      lastStudyDate: savedLastDate,
      lastCardId:
        typeof parsed.lastCardId === 'number' && parsed.lastCardId >= 1 && parsed.lastCardId <= TOTAL_CARDS
          ? parsed.lastCardId
          : 1,
      autoMarkRead: typeof parsed.autoMarkRead === 'boolean' ? parsed.autoMarkRead : true,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      darkMode: typeof parsed.darkMode === 'boolean' ? parsed.darkMode : false,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadState());
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shuffledOrder, setShuffledOrder] = useState<number[] | null>(null);
  const [currentCardId, setCurrentCardId] = useState<number>(() => persisted.lastCardId);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookmarkOpen, setBookmarkOpen] = useState(false);
  const [unlockedMilestone, setUnlockedMilestone] = useState<MilestoneStage | null>(null);

  // Top-card-only animation state (cards underneath remain 100% still)
  const [exitingCard, setExitingCard] = useState<ExitingCardSnapshot | null>(null);
  const [cardMotion, setCardMotion] = useState<CardMotion>('idle');
  const [sparkSignal, setSparkSignal] = useState(0);
  const [popSignal, setPopSignal] = useState(0);
  const exitKeyRef = useRef(0);
  const exitTimerRef = useRef<number | null>(null);
  const motionTimerRef = useRef<number | null>(null);
  const milestoneTimerRef = useRef<number | null>(null);
  const soundEnabledRef = useRef(persisted.soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = persisted.soundEnabled;
  }, [persisted.soundEnabled]);

  const readSet = useMemo(() => new Set(persisted.readIds), [persisted.readIds]);
  const bookmarkSet = useMemo(() => new Set(persisted.bookmarkedIds), [persisted.bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...persisted, lastCardId: currentCardId })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted, currentCardId]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', persisted.darkMode);
  }, [persisted.darkMode]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (motionTimerRef.current !== null) window.clearTimeout(motionTimerRef.current);
      if (milestoneTimerRef.current !== null) window.clearTimeout(milestoneTimerRef.current);
    };
  }, []);

  const totalBySubject = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of ALL_CARDS) {
      map[c.subject] = (map[c.subject] ?? 0) + 1;
    }
    return map;
  }, []);

  const readBySubject = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of ALL_CARDS) {
      if (readSet.has(c.id)) {
        map[c.subject] = (map[c.subject] ?? 0) + 1;
      }
    }
    return map;
  }, [readSet]);

  const kindCounts = useMemo<Record<CardKind, number>>(() => {
    const counts: Record<CardKind, number> = { note: 0, trick: 0, question: 0 };
    for (const c of ALL_CARDS) {
      counts[c.kind] += 1;
    }
    return counts;
  }, []);

  const scratchCount = useMemo(
    () => ALL_CARDS.filter((c) => Boolean(c.scratchSecret)).length,
    []
  );

  const bookmarkedCards = useMemo(
    () => ALL_CARDS.filter((c) => bookmarkSet.has(c.id)),
    [bookmarkSet]
  );

  const filteredCards = useMemo(() => {
    const rawQuery = searchQuery.trim().toLowerCase();
    const asciiQuery = rawQuery.replace(/[০-৯]/g, (d) =>
      String('০১২৩৪৫৬৭৮৯'.indexOf(d))
    );
    const list = ALL_CARDS.filter((card) => {
      if (selectedSubject !== 'all' && card.subject !== selectedSubject) return false;
      if (kindFilter === 'scratch') {
        if (!card.scratchSecret) return false;
      } else if (kindFilter !== 'all' && card.kind !== kindFilter) {
        return false;
      }
      if (filterMode === 'read' && !readSet.has(card.id)) return false;
      if (filterMode === 'unread' && readSet.has(card.id)) return false;
      if (filterMode === 'bookmarked' && !bookmarkSet.has(card.id)) return false;
      if (rawQuery) {
        const hay = [
          card.title,
          card.topic,
          card.content,
          card.exams,
          card.explanation ?? '',
          card.scratchSecret ?? '',
          ...(card.points ?? []),
          String(card.id),
          toBengaliDigits(card.id),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(rawQuery) && !hay.includes(asciiQuery)) return false;
      }
      return true;
    });

    if (shuffledOrder) {
      const rank = new Map<number, number>();
      shuffledOrder.forEach((id, i) => rank.set(id, i));
      return [...list].sort((a, b) => (rank.get(a.id) ?? 99999) - (rank.get(b.id) ?? 99999));
    }
    return list;
  }, [selectedSubject, kindFilter, filterMode, searchQuery, readSet, bookmarkSet, shuffledOrder]);

  const currentIndex = useMemo(() => {
    if (filteredCards.length === 0) return -1;
    const idx = filteredCards.findIndex((c) => c.id === currentCardId);
    return idx >= 0 ? idx : 0;
  }, [filteredCards, currentCardId]);

  const activeCard = currentIndex >= 0 ? filteredCards[currentIndex] : null;

  const upcomingCards = useMemo(() => {
    if (filteredCards.length <= 1 || currentIndex < 0) return [];
    const list = [];
    for (let i = 1; i <= 3; i++) {
      if (currentIndex + i < filteredCards.length) {
        list.push(filteredCards[currentIndex + i]);
      }
    }
    return list;
  }, [filteredCards, currentIndex]);

  const triggerMilestoneCelebration = useCallback((nextLen: number) => {
    if (!MILESTONE_TARGET_SET.has(nextLen)) return;
    const stage = getMilestoneByTarget(nextLen);
    if (!stage) return;
    setUnlockedMilestone(stage);
    if (soundEnabledRef.current) {
      window.setTimeout(() => playMilestone(), 90);
    }
    if (milestoneTimerRef.current !== null) window.clearTimeout(milestoneTimerRef.current);
    milestoneTimerRef.current = window.setTimeout(() => {
      setUnlockedMilestone(null);
    }, 4500);
  }, []);

  const markCardRead = useCallback(
    (cardId: number) => {
      setPersisted((prev) => {
        if (prev.readIds.includes(cardId)) return prev;
        const todayKey = getTodayKey();
        const nextLen = prev.readIds.length + 1;
        const streak = nextStreakValues(prev.lastStudyDate, prev.streakDays, todayKey);
        if (MILESTONE_TARGET_SET.has(nextLen)) {
          window.setTimeout(() => triggerMilestoneCelebration(nextLen), 60);
        }
        return {
          ...prev,
          readIds: [...prev.readIds, cardId],
          todayDate: todayKey,
          todayCount: prev.todayDate === todayKey ? prev.todayCount + 1 : 1,
          streakDays: streak.streakDays,
          lastStudyDate: streak.lastStudyDate,
        };
      });
      setPopSignal((s) => s + 1);
    },
    [triggerMilestoneCelebration]
  );

  const toggleCardRead = useCallback(
    (cardId: number) => {
      let added = false;
      setPersisted((prev) => {
        const exists = prev.readIds.includes(cardId);
        const todayKey = getTodayKey();
        if (exists) {
          return { ...prev, readIds: prev.readIds.filter((id) => id !== cardId) };
        }
        added = true;
        const nextLen = prev.readIds.length + 1;
        const streak = nextStreakValues(prev.lastStudyDate, prev.streakDays, todayKey);
        if (MILESTONE_TARGET_SET.has(nextLen)) {
          window.setTimeout(() => triggerMilestoneCelebration(nextLen), 60);
        }
        return {
          ...prev,
          readIds: [...prev.readIds, cardId],
          todayDate: todayKey,
          todayCount: prev.todayDate === todayKey ? prev.todayCount + 1 : 1,
          streakDays: streak.streakDays,
          lastStudyDate: streak.lastStudyDate,
        };
      });
      window.setTimeout(() => {
        if (added) {
          setPopSignal((s) => s + 1);
          if (soundEnabledRef.current) playReadTick();
        }
      }, 0);
    },
    [triggerMilestoneCelebration]
  );

  const toggleBookmark = useCallback((cardId: number) => {
    setPersisted((prev) => {
      const exists = prev.bookmarkedIds.includes(cardId);
      if (soundEnabledRef.current) playBookmark(!exists);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== cardId)
          : [...prev.bookmarkedIds, cardId],
      };
    });
  }, []);

  const handleRemoveBookmark = useCallback((cardId: number) => {
    setPersisted((prev) => ({
      ...prev,
      bookmarkedIds: prev.bookmarkedIds.filter((id) => id !== cardId),
    }));
  }, []);

  const handleClearAllBookmarks = useCallback(() => {
    setPersisted((prev) => ({
      ...prev,
      bookmarkedIds: [],
    }));
  }, []);

  const handleStudySavedDeck = useCallback(() => {
    setExitingCard(null);
    setSelectedSubject('all');
    setKindFilter('all');
    setSearchQuery('');
    setShuffledOrder(null);
    setFilterMode('bookmarked');
    setCardMotion('idle');
    if (bookmarkedCards.length > 0) {
      setCurrentCardId(bookmarkedCards[0].id);
    }
    setBookmarkOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [bookmarkedCards]);

  const handleScratchTick = useCallback(() => {
    if (soundEnabledRef.current) playScratchTick();
  }, []);

  const handleScratchReveal = useCallback(() => {
    if (soundEnabledRef.current) playScratchReveal();
  }, []);

  const handleAnswerFeedback = useCallback((isCorrect: boolean) => {
    if (!soundEnabledRef.current) return;
    if (isCorrect) {
      playCorrect();
    } else {
      playWrong();
    }
  }, []);

  // Only the departing top card animates away; the next card sits calmly in place underneath!
  const handleDismissNext = useCallback(
    (
      style: DismissStyle = 'right',
      answerSnapshot?: { selectedOption: number | null; showAnswer: boolean }
    ) => {
      if (!activeCard || filteredCards.length === 0) return;

      const nextIdx = (currentIndex + 1) % filteredCards.length;
      const nextCard = filteredCards[nextIdx];
      const willMark = persisted.autoMarkRead && !readSet.has(activeCard.id);

      // Snapshot departing top card so ONLY it flies/peels off
      exitKeyRef.current += 1;
      setExitingCard({
        key: exitKeyRef.current,
        card: activeCard,
        positionLabel: `${toBengaliDigits(currentIndex + 1)} / ${toBengaliDigits(filteredCards.length)}`,
        isRead: readSet.has(activeCard.id),
        isBookmarked: bookmarkSet.has(activeCard.id),
        style,
        selectedOption: answerSnapshot?.selectedOption ?? null,
        showAnswer: answerSnapshot?.showAnswer ?? false,
      });

      // Immediately place next card underneath at rest (ZERO movement on stack!)
      setCardMotion('idle');
      setCurrentCardId(nextCard.id);

      if (soundEnabledRef.current) {
        playCardSwipe(style === 'left' ? 'left' : 'right');
      }

      if (willMark) {
        markCardRead(activeCard.id);
        setSparkSignal((s) => s + 1);
      }

      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = window.setTimeout(
        () => {
          setExitingCard(null);
        },
        style === 'peel' ? 840 : 800
      );
    },
    [activeCard, filteredCards, currentIndex, persisted.autoMarkRead, readSet, bookmarkSet, markCardRead]
  );

  const handlePrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    const prevIdx = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
    setExitingCard(null);
    setCurrentCardId(filteredCards[prevIdx].id);
    setCardMotion('enter-left');
    if (soundEnabledRef.current) playCardPrev();
    if (motionTimerRef.current !== null) window.clearTimeout(motionTimerRef.current);
    motionTimerRef.current = window.setTimeout(() => {
      setCardMotion('idle');
    }, 700);
  }, [filteredCards, currentIndex]);

  const handleShuffle = useCallback(() => {
    const ids = ALL_CARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setExitingCard(null);
    setShuffledOrder(ids);
    setCurrentCardId(ids[0]);
    setCardMotion('shuffle');
    if (soundEnabledRef.current) playShuffle();
    if (motionTimerRef.current !== null) window.clearTimeout(motionTimerRef.current);
    motionTimerRef.current = window.setTimeout(() => setCardMotion('idle'), 640);
  }, []);

  const handleJumpToCard = useCallback((cardId: number) => {
    setExitingCard(null);
    setSelectedSubject('all');
    setFilterMode('all');
    setKindFilter('all');
    setSearchQuery('');
    setShuffledOrder(null);
    setCurrentCardId(cardId);
    setCardMotion('enter-left');
    if (soundEnabledRef.current) playCardPrev();
    if (motionTimerRef.current !== null) window.clearTimeout(motionTimerRef.current);
    motionTimerRef.current = window.setTimeout(() => setCardMotion('idle'), 700);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetProgress = useCallback(() => {
    const todayKey = getTodayKey();
    setPersisted((prev) => ({
      ...prev,
      readIds: [],
      bookmarkedIds: [],
      todayDate: todayKey,
      todayCount: 0,
      streakDays: 1,
      lastStudyDate: todayKey,
      lastCardId: 1,
    }));
    setUnlockedMilestone(null);
    setCurrentCardId(1);
    setFilterMode('all');
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (bookmarkOpen) setBookmarkOpen(false);
        if (drawerOpen) setDrawerOpen(false);
        return;
      }
      if (bookmarkOpen || drawerOpen) return;
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleDismissNext('right');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'b' && activeCard) {
        toggleBookmark(activeCard.id);
      } else if (e.key.toLowerCase() === 's') {
        handleShuffle();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookmarkOpen, drawerOpen, handleDismissNext, handlePrev, activeCard, toggleBookmark, handleShuffle]);

  const activeDeckLabel =
    selectedSubject === 'all'
      ? `মোট ${toBengaliDigits(TOTAL_CARDS)} কার্ড`
      : SUBJECT_MAP[selectedSubject].shortLabel;
  const activeDeckRead =
    selectedSubject === 'all' ? persisted.readIds.length : readBySubject[selectedSubject] ?? 0;
  const activeDeckTotal =
    selectedSubject === 'all' ? TOTAL_CARDS : totalBySubject[selectedSubject] ?? 0;

  return (
    <div className="h-dvh overflow-hidden lg:h-auto lg:min-h-dvh lg:overflow-visible flex flex-col overflow-x-clip text-slate-900 dark:text-slate-100">
      {/* Sleek Minimal Header — logo & brand text removed for maximum reading room */}
      <header className="shrink-0 sticky top-0 z-30 border-b border-white/70 dark:border-slate-800/80 bg-white/88 dark:bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex h-10 sm:h-14 max-w-6xl items-center justify-between gap-2 px-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setBookmarkOpen(true)}
            aria-label="সেভ করা কার্ড দেখুন"
            title="সেভ করা কার্ডের তালিকা খুলুন"
            className={`inline-flex h-8.5 sm:h-10 items-center gap-1.5 rounded-xl px-2.5 sm:px-3 text-xs font-bold transition-all active:scale-95 shrink-0 ${
              persisted.bookmarkedIds.length > 0
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-500/25 dark:text-amber-100 ring-1 ring-amber-300 dark:ring-amber-500/45 shadow-xs'
                : 'bg-slate-100/85 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-500 shrink-0"
              fill={persisted.bookmarkedIds.length > 0 ? 'currentColor' : 'none'}
            />
            <span>সেভ</span>
            <span
              className={`inline-flex min-w-[20px] h-5 items-center justify-center rounded-full px-1.5 font-display text-[11px] font-extrabold leading-none ${
                persisted.bookmarkedIds.length > 0
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {toBengaliDigits(persisted.bookmarkedIds.length)}
            </span>
          </button>

          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={handleShuffle}
              aria-label="কার্ড শাফেল করুন"
              title="কার্ড এলোমেলো করুন (S)"
              className={`inline-flex h-8.5 w-8.5 sm:h-10 sm:w-auto items-center justify-center gap-1.5 rounded-xl sm:px-3 text-xs font-semibold transition-all active:scale-95 ${
                shuffledOrder
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Shuffle className="h-4 w-4" />
              <span className="hidden sm:inline">শাফেল</span>
            </button>

            <button
              type="button"
              onClick={() => setPersisted((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
              aria-label={persisted.soundEnabled ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}
              title={persisted.soundEnabled ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}
              className={`flex h-8.5 w-8.5 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-colors active:scale-95 ${
                persisted.soundEnabled
                  ? 'text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-slate-800'
                  : 'text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {persisted.soundEnabled ? (
                <Volume2 className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              ) : (
                <VolumeX className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="বিষয় ও সার্চ প্যানেল খুলুন"
              className="inline-flex lg:hidden h-8.5 sm:h-10 items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/85 dark:bg-slate-900 px-2.5 text-[11.5px] font-bold text-slate-700 dark:text-slate-200 active:scale-95 transition-all"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-500" />
              বিষয় ও খোঁজ
            </button>

            <button
              type="button"
              onClick={() => setPersisted((p) => ({ ...p, darkMode: !p.darkMode }))}
              aria-label={persisted.darkMode ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
              className="flex h-8.5 w-8.5 sm:h-10 sm:w-10 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors active:scale-95"
            >
              {persisted.darkMode ? (
                <Sun className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-amber-400" />
              ) : (
                <Moon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — Full-screen fit on Mobile (no outer page scroll!) / 2-Col on Desktop */}
      <main className="mx-auto w-full max-w-6xl flex-1 min-h-0 flex flex-col lg:block overflow-hidden lg:overflow-visible px-2 pt-1.5 pb-1 sm:px-6 sm:pt-3.5 sm:pb-12">
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 gap-2 sm:gap-6 lg:items-start">
          {/* Primary Reading Stage */}
          <div className="flex-1 min-h-0 flex flex-col lg:block lg:col-span-8 gap-1.5 lg:space-y-4">
            <ProgressBar
              readCount={persisted.readIds.length}
              totalCount={TOTAL_CARDS}
              todayCount={persisted.todayCount}
              streakDays={persisted.streakDays}
              bookmarkedCount={persisted.bookmarkedIds.length}
              activeLabel={activeDeckLabel}
              activeRead={activeDeckRead}
              activeTotal={activeDeckTotal}
              popSignal={popSignal}
              onOpenBookmarks={() => setBookmarkOpen(true)}
            />

            {activeCard ? (
              <>
                <StudyCardView
                  card={activeCard}
                  upcomingCards={upcomingCards}
                  bundleRemaining={Math.max(1, filteredCards.length - currentIndex)}
                  positionLabel={`${toBengaliDigits(currentIndex + 1)} / ${toBengaliDigits(filteredCards.length)}`}
                  isRead={readSet.has(activeCard.id)}
                  isBookmarked={bookmarkSet.has(activeCard.id)}
                  bookmarkedCount={persisted.bookmarkedIds.length}
                  cardMotion={cardMotion}
                  exitingCard={exitingCard}
                  sparkSignal={sparkSignal}
                  onToggleRead={() => toggleCardRead(activeCard.id)}
                  onToggleBookmark={() => toggleBookmark(activeCard.id)}
                  onDismissNext={handleDismissNext}
                  onPrev={handlePrev}
                  onShuffle={handleShuffle}
                  onAnswerFeedback={handleAnswerFeedback}
                  onScratchTick={handleScratchTick}
                  onScratchReveal={handleScratchReveal}
                />

                <p className="hidden sm:block text-center text-xs text-slate-500 dark:text-slate-400">
                  টিপস: কার্ডের উপরের{' '}
                  <span className="font-bold text-rose-500">×</span> বাটন, নিচের{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">পরের কার্ড</span>{' '}
                  বাটন, সোয়াইপ অথবা{' '}
                  <kbd className="rounded-md bg-white/90 dark:bg-slate-800 px-1.5 py-0.5 text-[11px] font-semibold border border-slate-200 dark:border-slate-700">
                    →
                  </kbd>{' '}
                  /{' '}
                  <kbd className="rounded-md bg-white/90 dark:bg-slate-800 px-1.5 py-0.5 text-[11px] font-semibold border border-slate-200 dark:border-slate-700">
                    Space
                  </kbd>{' '}
                  চেপে পরের কার্ডে যান।
                </p>
              </>
            ) : (
              <div className="rounded-3xl border border-white/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900 p-10 text-center shadow-lg">
                <Sparkles className="mx-auto h-10 w-10 text-indigo-400 mb-3" />
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  কোনো কার্ড পাওয়া যায়নি
                </h2>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  অন্য বিষয়, ফিল্টার বা শব্দ দিয়ে খুঁজে দেখুন।
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSubject('all');
                    setFilterMode('all');
                    setKindFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex h-11 items-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 text-sm font-bold text-white shadow-md active:scale-95 transition-all"
                >
                  সব {toBengaliDigits(TOTAL_CARDS)}টি কার্ড দেখান
                </button>
              </div>
            )}
          </div>

          {/* Desktop Companion Rail */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20">
            <CompanionPanel
              selectedSubject={selectedSubject}
              onSelectSubject={setSelectedSubject}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterMode={filterMode}
              onFilterModeChange={setFilterMode}
              kindFilter={kindFilter}
              onKindFilterChange={setKindFilter}
              kindCounts={kindCounts}
              scratchCount={scratchCount}
              readBySubject={readBySubject}
              totalBySubject={totalBySubject}
              totalRead={persisted.readIds.length}
              totalCards={TOTAL_CARDS}
              bookmarkedCount={persisted.bookmarkedIds.length}
              autoMarkRead={persisted.autoMarkRead}
              onToggleAutoMark={() =>
                setPersisted((p) => ({ ...p, autoMarkRead: !p.autoMarkRead }))
              }
              soundEnabled={persisted.soundEnabled}
              onToggleSound={() =>
                setPersisted((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
              }
              onJumpToCard={handleJumpToCard}
              onOpenBookmarks={() => setBookmarkOpen(true)}
              onResetProgress={handleResetProgress}
            />
          </aside>
        </div>
      </main>

      {/* Bottom Horizontal Subject Scroll Dock (Mobile & Tablet) */}
      <nav
        aria-label="বিষয় নির্বাচন"
        className="lg:hidden shrink-0 z-20 border-t border-white/80 dark:border-slate-800/90 bg-white/92 dark:bg-slate-950/92 backdrop-blur-xl px-2 pt-1.5 pb-safe-sm shadow-[0_-6px_24px_-12px_rgba(15,23,42,0.16)]"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedSubject('all')}
            className={`shrink-0 h-8 rounded-full px-3 text-[11px] font-bold transition-all active:scale-95 ${
              selectedSubject === 'all'
                ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-sm shadow-indigo-500/30'
                : 'bg-slate-100/90 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800'
            }`}
          >
            📚 সব ({toBengaliDigits(TOTAL_CARDS)})
          </button>
          {SUBJECTS.map((subj) => {
            const active = selectedSubject === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedSubject(subj.id)}
                className={`shrink-0 h-8 rounded-full px-2.5 text-[11px] font-bold transition-all active:scale-95 flex items-center gap-1 ${
                  active
                    ? `bg-gradient-to-r ${subj.headerGradient} text-white shadow-sm`
                    : 'bg-slate-100/90 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <span aria-hidden="true" className="text-xs leading-none">
                  {SUBJECT_EMOJI[subj.id]}
                </span>
                {subj.shortLabel}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Companion Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <button
            type="button"
            aria-label="বন্ধ করুন"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
          />
          <div className="relative z-10 h-full w-[88%] max-w-sm overflow-y-auto bg-slate-50 dark:bg-slate-950 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                বিষয়, খোঁজ ও সেটিংস
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="প্যানেল বন্ধ করুন"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <CompanionPanel
              selectedSubject={selectedSubject}
              onSelectSubject={setSelectedSubject}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterMode={filterMode}
              onFilterModeChange={setFilterMode}
              kindFilter={kindFilter}
              onKindFilterChange={setKindFilter}
              kindCounts={kindCounts}
              scratchCount={scratchCount}
              readBySubject={readBySubject}
              totalBySubject={totalBySubject}
              totalRead={persisted.readIds.length}
              totalCards={TOTAL_CARDS}
              bookmarkedCount={persisted.bookmarkedIds.length}
              autoMarkRead={persisted.autoMarkRead}
              onToggleAutoMark={() =>
                setPersisted((p) => ({ ...p, autoMarkRead: !p.autoMarkRead }))
              }
              soundEnabled={persisted.soundEnabled}
              onToggleSound={() =>
                setPersisted((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
              }
              onJumpToCard={handleJumpToCard}
              onOpenBookmarks={() => setBookmarkOpen(true)}
              onResetProgress={handleResetProgress}
              onCloseMobile={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Dedicated Saved Cards Vault Modal */}
      <BookmarkVault
        open={bookmarkOpen}
        cards={bookmarkedCards}
        readSet={readSet}
        onClose={() => setBookmarkOpen(false)}
        onJumpToCard={handleJumpToCard}
        onRemoveBookmark={handleRemoveBookmark}
        onStudySavedDeck={handleStudySavedDeck}
        onClearAllBookmarks={handleClearAllBookmarks}
      />

      {/* Celebratory Milestone Unlock Banner */}
      {unlockedMilestone && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-14 sm:bottom-5 z-50 mx-auto max-w-md animate-milestone-pop"
        >
          <div
            className={`relative flex items-center gap-3.5 overflow-hidden rounded-3xl bg-gradient-to-r ${unlockedMilestone.accent} p-4 text-white shadow-2xl shadow-indigo-900/35 ring-2 ring-white/60`}
          >
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/25 backdrop-blur-xs text-3xl">
              {unlockedMilestone.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                <Trophy className="h-3.5 w-3.5" />
                নতুন মাইলস্টোন জয়!
              </div>
              <p className="font-display text-lg font-extrabold leading-tight truncate">
                {unlockedMilestone.title} — {unlockedMilestone.badge}
              </p>
              <p className="text-xs font-medium text-white/90">
                আপনি {toBengaliDigits(unlockedMilestone.target)}টি কার্ড সফলভাবে শেষ করেছেন!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setUnlockedMilestone(null)}
              aria-label="বন্ধ করুন"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
