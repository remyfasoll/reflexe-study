import React, { useState } from 'react';
import {
  Check,
  Star,
  Lock,
  Film,
  RotateCcw,
  Sparkles,
  BookOpen,
  X,
  ChevronRight,
  Flame,
  Zap,
  Volume2,
  VolumeX,
  Cloud,
  CloudOff,
} from 'lucide-react';
import type { Course, Chapter, ChapterProgress, StudyMode } from '../types/schema';
import type { PlayerStats } from '../utils/storage';
import type { SyncStatus } from '../utils/supabaseSync';
import { playPop } from '../utils/sounds';

interface RoadmapViewProps {
  course: Course;
  progressMap: Record<string, ChapterProgress>;
  stats: PlayerStats;
  syncStatus: SyncStatus;
  onOpenSync: () => void;
  mode: StudyMode;
  onChangeMode: (mode: StudyMode) => void;
  onToggleSound: () => void;
  onStartCard: (chapter: Chapter, mode: StudyMode, startCardId: string) => void;
  onStartExerciseScene: (chapter: Chapter, exerciseId: string, mode: StudyMode) => void;
  onRetryWrong: (chapter: Chapter, mode: StudyMode) => void;
  onResetChapter: (chapterId: string) => void;
}

// Smooth Duolingo-style horizontal offsets along the vertical path
const PATH_OFFSETS = [0, -56, -82, -52, 0, 56, 82, 52, 0, -54, -22, 28, 62, 16];

const UNIT_THEMES = [
  {
    bg: 'bg-[#58CC02]',
    border: 'border-[#46A302]',
    shadow: 'shadow-[0_5px_0_#46A302]',
    nodeActive: 'bg-[#58CC02] border-[#58CC02] shadow-[0_7px_0_#46A302]',
    nodeRing: 'border-[#58CC02]',
    tagText: 'text-[#46A302]',
    btnHover: 'hover:bg-[#4DB800]',
  },
  {
    bg: 'bg-[#1CB0F6]',
    border: 'border-[#1899D6]',
    shadow: 'shadow-[0_5px_0_#1899D6]',
    nodeActive: 'bg-[#1CB0F6] border-[#1CB0F6] shadow-[0_7px_0_#1899D6]',
    nodeRing: 'border-[#1CB0F6]',
    tagText: 'text-[#1899D6]',
    btnHover: 'hover:bg-[#14A1E6]',
  },
];

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  course,
  progressMap,
  stats,
  syncStatus,
  onOpenSync,
  mode,
  onChangeMode,
  onToggleSound,
  onStartCard,
  onStartExerciseScene,
  onRetryWrong,
  onResetChapter,
}) => {
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    course.chapters.find((c) => c.status === 'ready')?.id ?? course.chapters[0].id
  );

  const chapter = course.chapters.find((c) => c.id === activeChapterId) ?? course.chapters[0];
  const prog = progressMap[chapter.id];
  const correctSet = new Set(prog?.correctIds ?? []);
  const wrongSet = new Set(prog?.wrongIds ?? []);

  // Determine the single "next up" card across the entire chapter
  const nextCardId = chapter.cards.find((c) => !correctSet.has(c.id))?.id ?? null;

  return (
    <div className="min-h-screen bg-[#F8F7F4] pb-24">
      {/* ================================================================= */}
      {/* ULTRA-CLEAN FLOATING TOP HUD (Duolingo style)                     */}
      {/* ================================================================= */}
      <header className="sticky top-0 z-30 border-b border-[#EAE8E1] bg-[#F8F7F4]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[760px] items-center justify-between px-4 gap-3">
          {/* Chapter switcher pill */}
          <button
            type="button"
            onClick={() => {
              playPop();
              setChaptersOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#E5E3DC] bg-white px-3.5 py-2 text-sm font-extrabold text-[#2B2A27] shadow-[0_2px_0_#E5E3DC] hover:bg-[#FAF9F6] active:translate-y-[1px] transition-all"
          >
            <BookOpen className="h-4 w-4 text-[#58CC02]" />
            <span>Ch. {chapter.number}</span>
            <span className="hidden sm:inline font-bold text-[#7A776E]">· {chapter.title.split(' ').slice(0, 3).join(' ')}</span>
            <ChevronRight className="h-4 w-4 text-[#A39F95]" />
          </button>

          {/* Right HUD: Streak, XP, Mode toggle, Sound */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="inline-flex items-center gap-1 rounded-xl px-2 py-1 text-sm font-black text-[#FF9600]"
              title="Série de bonnes réponses"
            >
              <Flame className="h-5 w-5 fill-[#FF9600] text-[#FF9600]" />
              <span>{stats.streak}</span>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-xl px-2 py-1 text-sm font-black text-[#1CB0F6]"
              title="Points d'expérience"
            >
              <Zap className="h-5 w-5 fill-[#1CB0F6] text-[#1CB0F6]" />
              <span>{stats.xp}</span>
            </div>

            {/* Compact mode toggle */}
            <button
              type="button"
              onClick={() => {
                playPop();
                onChangeMode(mode === 'apprentissage' ? 'entrainement' : 'apprentissage');
              }}
              className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
                mode === 'apprentissage'
                  ? 'border-[#C5E8A8] bg-[#EFFFDF] text-[#3E8E00]'
                  : 'border-[#2B2A27] bg-[#2B2A27] text-white'
              }`}
              title={
                mode === 'apprentissage'
                  ? 'Mode Apprendre : formules visibles (cliquer pour passer en Défi)'
                  : 'Mode Défi : formules masquées (cliquer pour passer en Apprendre)'
              }
            >
              {mode === 'apprentissage' ? 'Apprendre' : 'Mode Défi'}
            </button>

            <button
              type="button"
              onClick={() => {
                playPop();
                onOpenSync();
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 transition-colors ${
                syncStatus === 'synced'
                  ? 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0284C7]'
                  : syncStatus === 'offline'
                  ? 'border-[#FED7AA] bg-[#FFF7ED] text-[#EA580C]'
                  : 'border-[#E5E3DC] bg-white text-[#7A776E] hover:text-[#2B2A27]'
              }`}
              aria-label="Synchroniser avec mon téléphone"
              title="Synchro cloud & QR code téléphone"
            >
              {syncStatus === 'offline' ? (
                <CloudOff className="h-4 w-4" />
              ) : (
                <Cloud className={`h-4 w-4 ${syncStatus === 'syncing' ? 'animate-pulse' : ''}`} />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onToggleSound();
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#E5E3DC] bg-white text-[#7A776E] hover:text-[#2B2A27] transition-colors"
              aria-label={stats.soundEnabled ? 'Couper le son' : 'Activer le son'}
              title={stats.soundEnabled ? 'Son activé' : 'Son coupé'}
            >
              {stats.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* SINGLE-COLUMN CENTERED WINDING GAME MAP (Zero clutter!)           */}
      {/* ================================================================= */}
      <main className="mx-auto max-w-[540px] px-4 pt-8 space-y-12">
        {/* Optional discrete "Refaire mes erreurs" pill if user has mistakes */}
        {wrongSet.size > 0 && (
          <div className="flex justify-center animate-fade-slide">
            <button
              type="button"
              onClick={() => {
                playPop();
                onRetryWrong(chapter, mode);
              }}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#FFC1C1] bg-[#FFF0F0] px-4 py-2 text-xs font-extrabold text-[#D92D20] shadow-[0_3px_0_#FFC1C1] hover:bg-[#FFE5E5] active:translate-y-[2px] active:shadow-none transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Réviser mes {wrongSet.size} erreur{wrongSet.size > 1 ? 's' : ''}
            </button>
          </div>
        )}

        {chapter.exercises.map((ex, exIdx) => {
          const theme = UNIT_THEMES[exIdx % UNIT_THEMES.length];
          const exCards = chapter.cards.filter((c) => c.exerciseId === ex.id);
          const isFirstUnit = exIdx === 0;

          return (
            <section key={ex.id} className="space-y-8">
              {/* Chunky Duolingo Unit Banner */}
              <div
                className={`flex items-center justify-between gap-4 rounded-3xl px-6 py-5 text-white ${theme.bg} ${theme.shadow}`}
              >
                <div>
                  <div className="text-[11px] font-black uppercase tracking-widest text-white/85">
                    Monde {exIdx + 1} · {ex.badge}
                  </div>
                  <h2 className="text-xl font-black leading-tight mt-0.5">{ex.title}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    onStartExerciseScene(chapter, ex.id, mode);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border-2 border-white/35 bg-white/15 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-white/25 active:scale-95 transition-all"
                >
                  <Film className="h-4 w-4" />
                  Histoire
                </button>
              </div>

              {/* Winding S-curve path with decorative 3D illustrations on the open flanks */}
              <div className="relative flex flex-col items-center gap-7 py-2">
                {/* Decorative 3D Company / Hospital island illustration */}
                <div
                  className={`pointer-events-none hidden sm:block absolute ${
                    isFirstUnit ? 'right-[-42px] top-[140px]' : 'left-[-36px] top-[50px]'
                  } w-44 animate-float-gentle`}
                >
                  <img
                    src={isFirstUnit ? './assets/hero-company.jpg' : './assets/hero-hospital.jpg'}
                    alt=""
                    className="w-full h-auto sticker-blend select-none"
                  />
                </div>

                {/* Decorative 3D Fino mascot waving on the opposite flank */}
                <div
                  className={`pointer-events-none hidden sm:block absolute ${
                    isFirstUnit ? 'left-[-38px] top-[440px]' : 'right-[-34px] top-[120px]'
                  } w-36 animate-float-gentle`}
                  style={{ animationDelay: '1.1s' }}
                >
                  <img
                    src={isFirstUnit ? './assets/mascot-happy.jpg' : './assets/mascot-think.jpg'}
                    alt="Mascotte Fino"
                    className="w-full h-auto sticker-blend select-none"
                  />
                </div>

                {/* Intro story milestone pill at top of the unit path */}
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    onStartExerciseScene(chapter, ex.id, mode);
                  }}
                  className="relative z-10 inline-flex items-center gap-2 rounded-full border-2 border-[#E5E3DC] bg-white px-4 py-2 text-xs font-extrabold text-[#4B4944] shadow-[0_4px_0_#E5E3DC] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[#FFC800] fill-[#FFC800]" />
                  Voir la mise en scène ({ex.badge})
                </button>

                {/* Clean round 3D level buttons */}
                {exCards.map((card, cIdx) => {
                  const globalIdx = chapter.cards.findIndex((c) => c.id === card.id);
                  const offset = PATH_OFFSETS[globalIdx % PATH_OFFSETS.length];
                  const isDone = correctSet.has(card.id);
                  const isWrong = wrongSet.has(card.id);
                  const isActive = card.id === nextCardId;
                  const isHovered = hoveredCardId === card.id;

                  let circleClasses =
                    'bg-[#E5E5E5] border-[#E5E5E5] text-[#AFAFAF] shadow-[0_7px_0_#CECECE] hover:bg-[#DCDCDC]';
                  if (isDone) {
                    circleClasses =
                      'bg-[#FFC800] border-[#FFC800] text-white shadow-[0_7px_0_#E5A800]';
                  } else if (isWrong) {
                    circleClasses =
                      'bg-[#FF4B4B] border-[#FF4B4B] text-white shadow-[0_7px_0_#D93434]';
                  } else if (isActive) {
                    circleClasses = `${theme.nodeActive} text-white`;
                  } else {
                    // Unlocked & playable anytime (soft clean blue-gray so user isn't blocked)
                    circleClasses =
                      'bg-white border-2 border-[#DCDAD2] text-[#5C5952] shadow-[0_7px_0_#DCDAD2] hover:border-[#1CB0F6] hover:text-[#1CB0F6]';
                  }

                  return (
                    <div
                      key={card.id}
                      className="relative z-10 flex flex-col items-center"
                      style={{ transform: `translateX(${offset}px)` }}
                    >
                      {/* Bouncing floating "JOUER" tag on the single active node */}
                      {isActive && (
                        <div
                          className={`mb-2.5 rounded-xl border-2 border-[#E5E3DC] bg-white px-3.5 py-1 text-xs font-black uppercase tracking-wider shadow-sm animate-bounce-tag ${theme.tagText}`}
                        >
                          {correctSet.size === 0 && cIdx === 0 ? 'Commencer' : 'Jouer'}
                        </div>
                      )}

                      {/* Hover tooltip pill (zero permanent clutter!) */}
                      {isHovered && !isActive && (
                        <div className="pointer-events-none absolute bottom-full mb-2.5 w-max max-w-[220px] rounded-xl bg-[#2B2A27] px-3 py-1.5 text-center text-xs font-bold text-white shadow-lg animate-fade-slide">
                          <span className="block text-[10px] font-semibold text-white/65">
                            {card.sourceRef}
                          </span>
                          {card.title}
                        </div>
                      )}

                      {/* Tactile 3D round node */}
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredCardId(card.id)}
                        onMouseLeave={() => setHoveredCardId(null)}
                        onClick={() => {
                          playPop();
                          // If it's the very first card of an untouched exercise in Apprendre mode, launch the story first!
                          if (
                            cIdx === 0 &&
                            mode === 'apprentissage' &&
                            !exCards.some((x) => correctSet.has(x.id) || wrongSet.has(x.id))
                          ) {
                            onStartExerciseScene(chapter, ex.id, mode);
                          } else {
                            onStartCard(chapter, mode, card.id);
                          }
                        }}
                        className={`relative flex h-[70px] w-[70px] items-center justify-center rounded-full font-black text-xl transition-all active:translate-y-[5px] active:shadow-none cursor-pointer ${circleClasses}`}
                        aria-label={`Étape ${globalIdx + 1} : ${card.title}`}
                      >
                        {isActive && (
                          <span
                            className={`absolute -inset-2 rounded-full border-[3px] animate-pulse-ring ${theme.nodeRing}`}
                          />
                        )}
                        {isDone ? (
                          <Check className="h-8 w-8 stroke-[3.5]" />
                        ) : isActive ? (
                          <Star className="h-8 w-8 fill-white text-white" />
                        ) : (
                          <span>{globalIdx + 1}</span>
                        )}
                      </button>

                      {/* Tiny subtle label ONLY on active or hovered node */}
                      {isActive && (
                        <span className="mt-2.5 text-xs font-extrabold text-[#5C5952] text-center max-w-[180px]">
                          {card.title}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Quiet locked teaser for Chapter 2 */}
        <div className="flex flex-col items-center gap-2 pt-4 opacity-60">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E5E3DC] text-[#9B978C] shadow-[0_6px_0_#D0CEC6]">
            <Lock className="h-6 w-6" />
          </div>
          <span className="text-xs font-extrabold text-[#7A776E]">
            Chapitre 2 · Titres hybrides (bientôt)
          </span>
        </div>

        {/* Quiet reset link at very bottom if progress exists */}
        {prog && (
          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={() => onResetChapter(chapter.id)}
              className="text-xs font-bold text-[#A39F95] hover:text-[#2B2A27] transition-colors"
            >
              Réinitialiser ma progression
            </button>
          </div>
        )}
      </main>

      {/* ================================================================= */}
      {/* CHAPTERS SWITCHER MODAL (Clean, tucked away until clicked)        */}
      {/* ================================================================= */}
      {chaptersOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-xs p-4"
          onClick={() => setChaptersOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border-2 border-[#E5E3DC] bg-white p-6 shadow-2xl animate-pop-in space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-[#2B2A27]">{course.title}</h2>
                <p className="text-xs font-semibold text-[#7A776E]">{course.level}</p>
              </div>
              <button
                type="button"
                onClick={() => setChaptersOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F2EE] text-[#66635B] hover:text-[#2B2A27]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-[65vh] overflow-y-auto pr-1">
              {course.chapters.map((ch) => {
                const isReady = ch.status === 'ready';
                const chProg = progressMap[ch.id];
                const done = chProg?.correctIds?.length ?? 0;
                const tot = ch.cards.length;
                const isCurrent = ch.id === chapter.id;

                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!isReady}
                    onClick={() => {
                      playPop();
                      setActiveChapterId(ch.id);
                      setChaptersOpen(false);
                    }}
                    className={`flex w-full items-center gap-3.5 rounded-2xl border-2 p-3.5 text-left transition-all ${
                      isReady
                        ? isCurrent
                          ? 'border-[#58CC02] bg-[#F2FFE8]'
                          : 'border-[#E5E3DC] bg-white hover:border-[#1CB0F6]'
                        : 'border-[#F0EFEA] bg-[#FAF9F6] opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-black text-base ${
                        isReady
                          ? 'bg-[#58CC02] text-white shadow-[0_3px_0_#46A302]'
                          : 'bg-[#E5E3DC] text-[#9B978C]'
                      }`}
                    >
                      {isReady ? ch.number : <Lock className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-extrabold text-[#2B2A27] truncate">
                        {ch.title}
                      </div>
                      <div className="text-xs font-semibold text-[#7A776E]">
                        {isReady ? `${done} / ${tot} étapes validées` : 'Bientôt disponible'}
                      </div>
                    </div>
                    {isReady && <ChevronRight className="h-4 w-4 text-[#A39F95]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
