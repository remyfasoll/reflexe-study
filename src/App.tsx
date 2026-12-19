import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { X, Calculator, Zap } from 'lucide-react';
import { ingenierieFinanciereCourse } from './data/ingenierieFinanciere';
import type { Chapter, StudyMode, ChapterProgress } from './types/schema';
import {
  loadAllProgress,
  saveChapterProgress,
  saveAllProgress,
  resetChapterProgress,
  loadPlayerStats,
  savePlayerStats,
  type PlayerStats,
} from './utils/storage';
import {
  consumeSyncCodeFromUrl,
  generateSyncCode,
  loadSyncCode,
  saveSyncCode,
  pullProfile,
  pushProfile,
  mergeProgress,
  mergeStats,
  type SyncStatus,
} from './utils/supabaseSync';
import { setSoundEnabled, playPop } from './utils/sounds';
import { RoadmapView } from './components/RoadmapView';
import { StudyCardView } from './components/StudyCardView';
import { ContextStoryCard } from './components/ContextStoryCard';
import { SessionSummary } from './components/SessionSummary';
import { MiniCalculator } from './components/MiniCalculator';
import { SyncModal } from './components/SyncModal';

type Screen = 'home' | 'scene' | 'study' | 'summary';

function initSyncCode(): string {
  const fromUrl = consumeSyncCodeFromUrl();
  if (fromUrl) return fromUrl;
  const saved = loadSyncCode();
  if (saved) return saved;
  const fresh = generateSyncCode();
  saveSyncCode(fresh);
  return fresh;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [mode, setMode] = useState<StudyMode>('apprentissage');
  const [sessionCardIds, setSessionCardIds] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [sessionResults, setSessionResults] = useState<Record<string, boolean>>({});
  const [sessionXp, setSessionXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [seenExerciseIds, setSeenExerciseIds] = useState<Set<string>>(new Set());
  const [activeSceneExerciseId, setActiveSceneExerciseId] = useState<string | null>(null);
  const [sceneReturnToCard, setSceneReturnToCard] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [syncOpen, setSyncOpen] = useState(false);

  const [syncCode, setSyncCode] = useState<string>(() => initSyncCode());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');

  const [progressMap, setProgressMap] = useState<Record<string, ChapterProgress>>(() =>
    loadAllProgress()
  );
  const [stats, setStats] = useState<PlayerStats>(() => loadPlayerStats());

  const pushTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSoundEnabled(stats.soundEnabled);
  }, [stats.soundEnabled]);

  const pushImmediate = useCallback(
    async (code: string, nextProgress: Record<string, ChapterProgress>, nextStats: PlayerStats) => {
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
      setSyncStatus('syncing');
      try {
        await pushProfile(code, nextProgress, nextStats);
        setSyncStatus('synced');
      } catch {
        setSyncStatus('offline');
      }
    },
    []
  );

  const syncWithCloud = useCallback(
    async (code: string, replaceLocal = false) => {
      setSyncStatus('syncing');
      try {
        const remote = await pullProfile(code);
        const localProg = loadAllProgress();
        const localStats = loadPlayerStats();

        if (remote) {
          const mergedProg = replaceLocal ? remote.progress : mergeProgress(localProg, remote.progress);
          const mergedSt = replaceLocal
            ? { ...remote.stats, soundEnabled: localStats.soundEnabled }
            : mergeStats(localStats, remote.stats);
          saveAllProgress(mergedProg);
          savePlayerStats(mergedSt);
          setProgressMap(mergedProg);
          setStats(mergedSt);

          // Push back only if merged differs from remote
          if (
            JSON.stringify(mergedProg) !== JSON.stringify(remote.progress) ||
            mergedSt.xp !== remote.stats.xp ||
            mergedSt.streak !== remote.stats.streak ||
            mergedSt.bestStreak !== remote.stats.bestStreak
          ) {
            await pushProfile(code, mergedProg, mergedSt);
          }
        } else {
          // First time this code is used: seed cloud with local progress
          await pushProfile(code, localProg, localStats);
        }
        setSyncStatus('synced');
      } catch {
        setSyncStatus('offline');
        throw new Error('sync_failed');
      }
    },
    []
  );

  // Auto-sync on mount, tab visibility resume (iOS PWA + Mac), reconnect, and gentle 15s poll
  useEffect(() => {
    syncWithCloud(syncCode).catch(() => {});

    const triggerSync = () => {
      if (document.visibilityState === 'visible') {
        syncWithCloud(syncCode).catch(() => {});
      }
    };

    const interval = window.setInterval(triggerSync, 15000);
    window.addEventListener('focus', triggerSync);
    window.addEventListener('online', triggerSync);
    document.addEventListener('visibilitychange', triggerSync);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', triggerSync);
      window.removeEventListener('online', triggerSync);
      document.removeEventListener('visibilitychange', triggerSync);
    };
  }, [syncCode, syncWithCloud]);

  const handleSwitchSyncCode = async (newCode: string) => {
    saveSyncCode(newCode);
    setSyncCode(newCode);
    await syncWithCloud(newCode, false);
  };

  const toggleSound = () => {
    setStats((prev) => {
      const next = { ...prev, soundEnabled: !prev.soundEnabled };
      savePlayerStats(next);
      setSoundEnabled(next.soundEnabled);
      if (next.soundEnabled) playPop();
      return next;
    });
  };

  const sessionCards = useMemo(() => {
    if (!activeChapter) return [];
    const byId = new Map(activeChapter.cards.map((c) => [c.id, c]));
    return sessionCardIds
      .map((id) => byId.get(id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [activeChapter, sessionCardIds]);

  const startSession = (
    chapter: Chapter,
    chosenMode: StudyMode,
    onlyWrong = false,
    startCardId?: string
  ) => {
    const existing = progressMap[chapter.id];
    const ids =
      onlyWrong && existing && existing.wrongIds.length > 0
        ? existing.wrongIds
        : chapter.cards.map((c) => c.id);

    const startIndex = startCardId ? Math.max(0, ids.indexOf(startCardId)) : 0;
    const firstCard = chapter.cards.find((c) => c.id === ids[startIndex]);

    setActiveChapter(chapter);
    setMode(chosenMode);
    setSessionCardIds(ids);
    setCurrentIdx(startIndex);
    setSessionResults({});
    setSessionXp(0);
    setCombo(0);
    setCalcOpen(false);
    setSceneReturnToCard(false);
    setSeenExerciseIds(new Set(firstCard ? [firstCard.exerciseId] : []));
    setScreen('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startExerciseScene = (chapter: Chapter, exerciseId: string, chosenMode: StudyMode) => {
    const ids = chapter.cards.map((c) => c.id);
    const firstCardOfExIdx = chapter.cards.findIndex((c) => c.exerciseId === exerciseId);

    setActiveChapter(chapter);
    setMode(chosenMode);
    setSessionCardIds(ids);
    setCurrentIdx(firstCardOfExIdx >= 0 ? firstCardOfExIdx : 0);
    setSessionResults({});
    setSessionXp(0);
    setCombo(0);
    setCalcOpen(false);
    setActiveSceneExerciseId(exerciseId);
    setSeenExerciseIds(new Set([exerciseId]));
    setSceneReturnToCard(false);
    setScreen('scene');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (cardId: string, isFirstTryCorrect: boolean) => {
    setSessionResults((prev) => ({ ...prev, [cardId]: isFirstTryCorrect }));

    const gained = isFirstTryCorrect ? 15 : 5;
    setSessionXp((x) => x + gained);

    let nextStats = stats;
    if (isFirstTryCorrect) {
      setCombo((c) => c + 1);
      const nextStreak = stats.streak + 1;
      nextStats = {
        ...stats,
        xp: stats.xp + gained,
        streak: nextStreak,
        bestStreak: Math.max(stats.bestStreak, nextStreak),
      };
    } else {
      setCombo(0);
      nextStats = { ...stats, xp: stats.xp + gained, streak: 0 };
    }
    savePlayerStats(nextStats);
    setStats(nextStats);

    if (!activeChapter) return;
    const prevProg: ChapterProgress = progressMap[activeChapter.id] ?? {
      completedIds: [],
      correctIds: [],
      wrongIds: [],
    };

    const completedSet = new Set(prevProg.completedIds);
    completedSet.add(cardId);
    const correctSet = new Set(prevProg.correctIds);
    const wrongSet = new Set(prevProg.wrongIds);

    if (isFirstTryCorrect) {
      correctSet.add(cardId);
      wrongSet.delete(cardId);
    } else {
      wrongSet.add(cardId);
      correctSet.delete(cardId);
    }

    const updated: ChapterProgress = {
      ...prevProg,
      completedIds: Array.from(completedSet),
      correctIds: Array.from(correctSet),
      wrongIds: Array.from(wrongSet),
      lastPlayedAt: new Date().toISOString(),
    };

    saveChapterProgress(activeChapter.id, updated);
    const nextProgressMap = { ...progressMap, [activeChapter.id]: updated };
    setProgressMap(nextProgressMap);
    void pushImmediate(syncCode, nextProgressMap, nextStats);
  };

  const handleNext = () => {
    if (currentIdx + 1 < sessionCards.length) {
      const nextIdx = currentIdx + 1;
      const nextCard = sessionCards[nextIdx];
      setCurrentIdx(nextIdx);

      if (
        mode === 'apprentissage' &&
        activeChapter &&
        nextCard &&
        !seenExerciseIds.has(nextCard.exerciseId) &&
        activeChapter.exercises.some((e) => e.id === nextCard.exerciseId)
      ) {
        setSeenExerciseIds((prev) => new Set(prev).add(nextCard.exerciseId));
        setActiveSceneExerciseId(nextCard.exerciseId);
        setSceneReturnToCard(false);
        setScreen('scene');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCalcOpen(false);
      setScreen('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReset = (chapterId: string) => {
    resetChapterProgress(chapterId);
    const nextProgressMap = { ...progressMap };
    delete nextProgressMap[chapterId];
    setProgressMap(nextProgressMap);
    void pushImmediate(syncCode, nextProgressMap, stats);
  };

  const correctInSession = Object.values(sessionResults).filter(Boolean).length;
  const wrongInSessionIds = Object.entries(sessionResults)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);

  const activeSceneExercise =
    activeChapter?.exercises.find((e) => e.id === activeSceneExerciseId) ?? null;

  const progressPct =
    sessionCards.length > 0
      ? Math.round(
          ((currentIdx + (sessionResults[sessionCards[currentIdx]?.id] !== undefined ? 1 : 0)) /
            sessionCards.length) *
            100
        )
      : 0;

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#2B2A27] flex flex-col">
      {/* Ultra-minimal Duolingo gameplay header */}
      {(screen === 'study' || screen === 'scene') && activeChapter && (
        <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[760px] items-center gap-4 px-5">
            <button
              type="button"
              onClick={() => {
                playPop();
                setCalcOpen(false);
                setScreen('home');
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#A39F95] hover:bg-[#EAE8E1] hover:text-[#2B2A27] transition-colors"
              aria-label="Retour à la carte"
            >
              <X className="h-6 w-6 stroke-[2.8]" />
            </button>

            <div className="h-4 flex-1 rounded-full bg-[#E5E3DC] overflow-hidden">
              <div
                className="relative h-full rounded-full bg-[#58CC02] transition-all duration-400 ease-out"
                style={{ width: `${Math.max(screen === 'scene' ? 6 : 8, progressPct)}%` }}
              >
                <div className="absolute inset-x-2 top-1 h-1 rounded-full bg-white/30" />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 text-sm font-black text-[#1CB0F6]">
                <Zap className="h-4 w-4 fill-[#1CB0F6]" />
                {sessionXp}
              </span>

              {screen === 'study' && (
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    setCalcOpen((o) => !o);
                  }}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 transition-all ${
                    calcOpen
                      ? 'border-[#1CB0F6] bg-[#E0F2FE] text-[#1899D6]'
                      : 'border-[#E5E3DC] bg-white text-[#7A776E] hover:text-[#2B2A27]'
                  }`}
                  title="Calculatrice rapide"
                >
                  <Calculator className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Floating Mini-Calculator */}
      {calcOpen && screen === 'study' && (
        <MiniCalculator onClose={() => setCalcOpen(false)} />
      )}

      {/* Cloud Sync & Phone QR Modal */}
      {syncOpen && (
        <SyncModal
          syncCode={syncCode}
          status={syncStatus}
          onSwitchCode={handleSwitchSyncCode}
          onForceSync={async () => {
            await syncWithCloud(syncCode).catch(() => {});
          }}
          onClose={() => setSyncOpen(false)}
        />
      )}

      {/* Screens */}
      {screen === 'home' && (
        <RoadmapView
          course={ingenierieFinanciereCourse}
          progressMap={progressMap}
          stats={stats}
          syncStatus={syncStatus}
          onOpenSync={() => setSyncOpen(true)}
          mode={mode}
          onChangeMode={setMode}
          onToggleSound={toggleSound}
          onStartCard={(ch, m, cardId) => startSession(ch, m, false, cardId)}
          onStartExerciseScene={startExerciseScene}
          onRetryWrong={(ch, m) => startSession(ch, m, true)}
          onResetChapter={handleReset}
        />
      )}

      {screen === 'scene' && activeSceneExercise && (
        <main className="flex-1 flex items-center">
          <ContextStoryCard
            exercise={activeSceneExercise}
            isModal={sceneReturnToCard}
            onStartQuestions={() => {
              setScreen('study');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </main>
      )}

      {screen === 'study' && activeChapter && sessionCards[currentIdx] && (
        <main className="flex-1 flex items-center">
          <StudyCardView
            card={sessionCards[currentIdx]}
            glossary={activeChapter.glossary}
            mode={mode}
            combo={combo}
            cardIndex={currentIdx}
            totalCards={sessionCards.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onReviewScene={() => {
              const exId = sessionCards[currentIdx].exerciseId;
              if (activeChapter.exercises.some((e) => e.id === exId)) {
                setActiveSceneExerciseId(exId);
                setSceneReturnToCard(true);
                setScreen('scene');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          />
        </main>
      )}

      {screen === 'summary' && activeChapter && (
        <main className="flex-1 flex items-center">
          <SessionSummary
            chapter={activeChapter}
            totalInSession={sessionCards.length}
            correctCount={correctInSession}
            xpEarned={sessionXp}
            wrongCardIds={wrongInSessionIds}
            mode={mode}
            onRetryWrong={() => {
              setSessionCardIds(wrongInSessionIds);
              setCurrentIdx(0);
              setSessionResults({});
              setSessionXp(0);
              setCombo(0);
              setScreen('study');
            }}
            onRestartMode={(newMode) => startSession(activeChapter, newMode, false)}
            onBackHome={() => setScreen('home')}
          />
        </main>
      )}
    </div>
  );
}

export default App;
