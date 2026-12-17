import React from 'react';
import {
  BookOpen,
  Zap,
  Clock,
  CheckCircle2,
  Lock,
  ArrowRight,
  RotateCcw,
  Layers,
} from 'lucide-react';
import type { Course, Chapter, ChapterProgress, StudyMode } from '../types/schema';

interface HomeViewProps {
  course: Course;
  progressMap: Record<string, ChapterProgress>;
  onStartChapter: (chapter: Chapter, mode: StudyMode, onlyWrong?: boolean) => void;
  onResetChapter: (chapterId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  course,
  progressMap,
  onStartChapter,
  onResetChapter,
}) => {
  return (
    <div className="w-full max-w-[820px] mx-auto px-6 py-10 space-y-8 animate-fade-slide">
      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE4F7] bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#3B5BDB]">
          <Layers className="h-3.5 w-3.5" />
          Réflexe · Révision active par TD
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#1C1B18]">{course.title}</h1>
            <p className="mt-1 text-sm text-[#66635B]">
              {course.level}
              {course.professor ? ` · ${course.professor}` : ''} — {course.description}
            </p>
          </div>
        </div>
      </header>

      {/* Mode legend banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#DCE4F7] bg-[#F5F8FF] p-4 flex items-start gap-3">
          <div className="rounded-lg bg-white p-2 border border-[#DCE4F7] text-[#3B5BDB]">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#1C1B18]">Mode Apprentissage</div>
            <p className="text-xs text-[#57544D] mt-0.5 leading-relaxed">
              Idéal sans avoir lu le cours : la formule et les définitions sont affichées sous chaque question.
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-[#E6E4DD] bg-white p-4 flex items-start gap-3">
          <div className="rounded-lg bg-[#FAF9F6] p-2 border border-[#E6E4DD] text-[#1C1B18]">
            <Zap className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#1C1B18]">Mode Entraînement</div>
            <p className="text-xs text-[#57544D] mt-0.5 leading-relaxed">
              Les formules sont masquées par défaut (1 clic pour les révéler) pour ancrer tes réflexes partiel.
            </p>
          </div>
        </div>
      </div>

      {/* Chapter list */}
      <div className="space-y-3.5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8C887E]">
          Parcours du cours ({course.chapters.length} chapitres)
        </h2>

        {course.chapters.map((chapter) => {
          const isReady = chapter.status === 'ready';
          const prog = progressMap[chapter.id];
          const total = chapter.cards.length;
          const correctCount = prog?.correctIds?.length ?? 0;
          const wrongCount = prog?.wrongIds?.length ?? 0;
          const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

          return (
            <div
              key={chapter.id}
              className={`rounded-2xl border p-5 transition-all ${
                isReady
                  ? 'border-[#E6E4DD] bg-white shadow-[0_1px_3px_rgba(28,27,24,0.04)] hover:border-[#C5D2FF]'
                  : 'border-[#ECEAE3] bg-[#FAF9F6]/70 opacity-70'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1 min-w-[240px]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-6 items-center rounded-md px-2 text-xs font-semibold ${
                        isReady
                          ? 'bg-[#EEF2FF] text-[#3B5BDB]'
                          : 'bg-[#ECEAE3] text-[#8C887E]'
                      }`}
                    >
                      Chapitre {chapter.number}
                    </span>
                    {isReady ? (
                      <span className="inline-flex items-center gap-1 text-xs text-[#66635B]">
                        <Clock className="h-3.5 w-3.5" />
                        {total} fiches · ~{chapter.estimatedMinutes} min
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-[#8C887E]">
                        <Lock className="h-3 w-3" />
                        À générer après validation du format
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[#1C1B18]">{chapter.title}</h3>
                  <p className="text-sm text-[#66635B]">{chapter.subtitle}</p>

                  {isReady && chapter.sources.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {chapter.sources.map((src, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-[#FAF9F6] border border-[#ECEAE3] px-2 py-0.5 text-[11px] font-medium text-[#66635B]"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions for ready chapter */}
                {isReady && (
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onStartChapter(chapter, 'apprentissage')}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#3B5BDB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#364FC7] transition-all active:scale-[0.98]"
                      >
                        <BookOpen className="h-4 w-4" />
                        Apprendre
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartChapter(chapter, 'entrainement')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E0D8] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1C1B18] hover:bg-[#FAF9F6] transition-all"
                        title="Formules masquées par défaut"
                      >
                        <Zap className="h-4 w-4 text-[#D97706]" />
                        Entraînement
                      </button>
                    </div>

                    {wrongCount > 0 && (
                      <button
                        type="button"
                        onClick={() => onStartChapter(chapter, 'apprentissage', true)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C92A2A] hover:underline"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Refaire mes {wrongCount} erreur{wrongCount > 1 ? 's' : ''}
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Progress bar for ready chapter */}
              {isReady && prog && (
                <div className="mt-4 pt-3.5 border-t border-[#F1F0EC]">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#4A4842]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2B8A3E]" />
                      Maîtrise : {correctCount}/{total} fiches ({pct}%)
                    </span>
                    <button
                      type="button"
                      onClick={() => onResetChapter(chapter.id)}
                      className="text-[#8C887E] hover:text-[#1C1B18] transition-colors"
                    >
                      Réinitialiser
                    </button>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#ECEAE3] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#2B8A3E] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
