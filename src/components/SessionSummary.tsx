import React, { useState, useEffect } from 'react';
import { RotateCcw, ArrowLeft, Zap, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import type { Chapter, StudyMode } from '../types/schema';
import { MathBlock } from './MathBlock';
import { ConfettiBurst } from './ConfettiBurst';
import { playFanfare, playPop } from '../utils/sounds';

interface SessionSummaryProps {
  chapter: Chapter;
  totalInSession: number;
  correctCount: number;
  xpEarned: number;
  wrongCardIds: string[];
  mode: StudyMode;
  onRetryWrong: () => void;
  onRestartMode: (newMode: StudyMode) => void;
  onBackHome: () => void;
}

export const SessionSummary: React.FC<SessionSummaryProps> = ({
  chapter,
  totalInSession,
  correctCount,
  xpEarned,
  wrongCardIds,
  mode,
  onRetryWrong,
  onRestartMode,
  onBackHome,
}) => {
  const [showFormulas, setShowFormulas] = useState(false);
  const accuracy = totalInSession > 0 ? Math.round((correctCount / totalInSession) * 100) : 0;

  useEffect(() => {
    playFanfare();
  }, []);

  return (
    <div className="w-full max-w-[600px] mx-auto px-4 pt-6 pb-16 space-y-6 animate-fade-slide">
      <ConfettiBurst active={accuracy >= 60} />

      <section className="rounded-3xl border-2 border-[#E5E3DC] bg-white p-8 text-center shadow-[0_6px_0_#EAE8E1] space-y-5">
        <img
          src="./assets/mascot-happy.jpg"
          alt="Fino fête ta réussite !"
          className="mx-auto h-32 w-32 object-contain sticker-blend animate-float-gentle select-none"
        />

        <div>
          <h1 className="text-3xl font-black text-[#2B2A27]">
            {accuracy === 100 ? 'Leçon parfaite ! 🎉' : accuracy >= 70 ? 'Bravo, bien joué !' : 'Session terminée !'}
          </h1>
          <p className="mt-1 text-sm font-bold text-[#7A776E]">
            {wrongCardIds.length === 0
              ? 'Tu as verrouillé les réflexes de ce parcours.'
              : `Plus que ${wrongCardIds.length} petite${wrongCardIds.length > 1 ? 's' : ''} fiche${wrongCardIds.length > 1 ? 's' : ''} à revoir pour le sans-faute.`}
          </p>
        </div>

        {/* 3 colorful Duolingo-style stat boxes */}
        <div className="grid grid-cols-3 gap-3 pt-1">
          <div className="rounded-2xl border-2 border-[#FFC800] bg-[#FFC800] p-0.5">
            <div className="py-1 text-[10px] font-black uppercase tracking-wider text-white">
              XP gagnés
            </div>
            <div className="rounded-xl bg-white py-2.5 font-mono text-xl font-black text-[#E5A800]">
              +{xpEarned}
            </div>
          </div>
          <div className="rounded-2xl border-2 border-[#58CC02] bg-[#58CC02] p-0.5">
            <div className="py-1 text-[10px] font-black uppercase tracking-wider text-white">
              Précision
            </div>
            <div className="rounded-xl bg-white py-2.5 font-mono text-xl font-black text-[#46A302]">
              {accuracy}%
            </div>
          </div>
          <div className="rounded-2xl border-2 border-[#1CB0F6] bg-[#1CB0F6] p-0.5">
            <div className="py-1 text-[10px] font-black uppercase tracking-wider text-white">
              Score
            </div>
            <div className="rounded-xl bg-white py-2.5 font-mono text-xl font-black text-[#1899D6]">
              {correctCount}/{totalInSession}
            </div>
          </div>
        </div>

        {/* Big chunky action buttons */}
        <div className="flex flex-col gap-2.5 pt-2">
          {wrongCardIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                playPop();
                onRetryWrong();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1CB0F6] px-6 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-[0_4px_0_#1899D6] hover:bg-[#14A1E6] active:translate-y-[3px] active:shadow-none transition-all"
            >
              <RotateCcw className="h-4 w-4" />
              Refaire mes erreurs ({wrongCardIds.length})
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playPop();
              onBackHome();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#58CC02] px-6 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-[0_4px_0_#46A302] hover:bg-[#4DB800] active:translate-y-[3px] active:shadow-none transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la carte
          </button>

          {mode === 'apprentissage' && (
            <button
              type="button"
              onClick={() => {
                playPop();
                onRestartMode('entrainement');
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[#E5E3DC] bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#5C5952] hover:bg-[#FAF9F6] transition-all"
            >
              <Zap className="h-4 w-4 text-[#FF9600]" />
              Tenter le Mode Défi (sans formules)
            </button>
          )}
        </div>
      </section>

      {/* Collapsible Formula Cheat Sheet */}
      <section className="rounded-3xl border-2 border-[#E5E3DC] bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => {
            playPop();
            setShowFormulas((p) => !p);
          }}
          className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#FAF9F6]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#2B2A27]">
            <BookOpen className="h-4 w-4 text-[#1CB0F6]" />
            Fiche mémo des 6 formules (Chapitre {chapter.number})
          </span>
          {showFormulas ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showFormulas && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 px-6 pb-6 animate-fade-slide">
            {chapter.formulaSheet.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#EAE8E1] bg-[#FAF9F6] p-3.5 text-center"
              >
                <div className="text-xs font-extrabold text-[#1899D6] mb-1.5">{item.name}</div>
                <MathBlock latex={item.latex} displayMode={true} />
                <div className="text-[11px] font-semibold text-[#7A776E] mt-1.5">
                  {item.whenToUse}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
