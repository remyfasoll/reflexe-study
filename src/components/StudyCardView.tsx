import React, { useState, useEffect, useMemo } from 'react';
import {
  Lightbulb,
  Film,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import type { StudyCard, GlossaryEntry, StudyMode, ChoiceOption } from '../types/schema';
import { RichText } from './RichText';
import { MathBlock } from './MathBlock';
import { playPop, playCorrect, playWrong } from '../utils/sounds';

interface StudyCardViewProps {
  card: StudyCard;
  glossary: Record<string, GlossaryEntry>;
  mode: StudyMode;
  combo: number;
  cardIndex: number;
  totalCards: number;
  onAnswer: (cardId: string, isFirstTryCorrect: boolean) => void;
  onNext: () => void;
  onReviewScene?: () => void;
}

/** Fisher-Yates shuffle returning a new array */
function shuffleChoices(choices: ChoiceOption[]): ChoiceOption[] {
  const arr = [...choices];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const StudyCardView: React.FC<StudyCardViewProps> = ({
  card,
  glossary,
  mode,
  combo,
  cardIndex,
  totalCards,
  onAnswer,
  onNext,
  onReviewScene,
}) => {
  // Fresh random order every time a new card is shown
  const shuffledChoices = useMemo(() => shuffleChoices(card.choices), [card.id]);

  const [eliminatedIds, setEliminatedIds] = useState<ChoiceOption['id'][]>([]);
  const [lastPickedId, setLastPickedId] = useState<ChoiceOption['id'] | null>(null);
  const [solved, setSolved] = useState<boolean>(false);
  const [helpOpen, setHelpOpen] = useState<boolean>(mode === 'apprentissage');
  const [hintOpen, setHintOpen] = useState<boolean>(false);
  const [detailsOpen, setDetailsOpen] = useState<boolean>(false);

  // Reset cleanly on card change
  useEffect(() => {
    setEliminatedIds([]);
    setLastPickedId(null);
    setSolved(false);
    setHelpOpen(mode === 'apprentissage');
    setHintOpen(false);
    setDetailsOpen(false);
  }, [card.id, mode]);

  const lastPicked = shuffledChoices.find((c) => c.id === lastPickedId) ?? null;
  const hadMistake = eliminatedIds.length > 0;

  const handleSelect = (choice: ChoiceOption) => {
    if (solved) return;
    if (eliminatedIds.includes(choice.id)) return;

    setLastPickedId(choice.id);

    if (choice.isCorrect) {
      setSolved(true);
      const firstTry = eliminatedIds.length === 0;
      playCorrect(firstTry ? combo + 1 : 1);
      // Automatically show calculation details if they needed >1 try, keep clean if 1st try
      setDetailsOpen(!firstTry);
      onAnswer(card.id, firstTry);
    } else {
      playWrong();
      setEliminatedIds((prev) => [...prev, choice.id]);
    }
  };

  // Keyboard shortcuts: 1-4 to pick remaining choice, Enter for next (once solved), H to toggle formula
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (!solved) {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx !== -1 && shuffledChoices[idx]) {
          e.preventDefault();
          handleSelect(shuffledChoices[idx]);
          return;
        }
        if (e.key.toLowerCase() === 'h') {
          e.preventDefault();
          playPop();
          setHelpOpen((prev) => !prev);
        }
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        playPop();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [solved, shuffledChoices, eliminatedIds, onNext, combo]);

  const useTwoCols = shuffledChoices.every((c) => c.label.length <= 42);

  return (
    <>
      {/* Main ultra-airy centered stage */}
      <div
        key={card.id}
        className="w-full max-w-[660px] mx-auto px-4 pt-3 pb-48 space-y-6 animate-fade-slide"
      >
        {/* Tiny quiet top row: source + data chips + review story */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-lg bg-[#EAE8E1] px-2.5 py-1 text-[11px] font-extrabold text-[#5C5952]">
              {card.sourceRef}
            </span>
            {card.dataPills?.map((pill, i) => (
              <span
                key={i}
                className={`inline-flex items-baseline gap-1 rounded-lg px-2 py-1 text-[11px] font-bold border ${
                  pill.highlight
                    ? 'bg-[#E0F2FE] border-[#BAE6FD] text-[#0369A1]'
                    : 'bg-white border-[#E5E3DC] text-[#5C5952]'
                }`}
              >
                <span className="opacity-75">{pill.label}</span>
                <span className="font-mono font-extrabold">{pill.value}</span>
              </span>
            ))}
          </div>

          {onReviewScene && (
            <button
              type="button"
              onClick={() => {
                playPop();
                onReviewScene();
              }}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1CB0F6] hover:text-[#1899D6]"
            >
              <Film className="h-3.5 w-3.5" />
              Schéma
            </button>
          )}
        </div>

        {/* Mascot + Big clear Question */}
        <div className="flex items-start gap-4">
          <img
            src={solved ? './assets/mascot-happy.jpg' : './assets/mascot-think.jpg'}
            alt="Fino"
            className="hidden sm:block h-20 w-20 shrink-0 rounded-2xl object-contain sticker-blend select-none -mt-1"
          />
          <div className="flex-1 space-y-2">
            <h2 className="text-[21px] sm:text-[23px] font-black leading-[1.35] text-[#2B2A27]">
              <RichText text={card.question} glossary={glossary} />
            </h2>
            {card.dialogue && mode === 'apprentissage' && (
              <p className="text-sm font-semibold text-[#7A776E] italic">
                « <RichText text={card.dialogue.quote} glossary={glossary} /> »
              </p>
            )}
          </div>
        </div>

        {/* Clean Formula / Help card */}
        {helpOpen ? (
          <div className="rounded-2xl border-2 border-[#DCE8F8] bg-[#F4F9FF] px-5 py-4 space-y-2.5 animate-fade-slide">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#1899D6]">
                <BookOpen className="h-3.5 w-3.5" />
                La formule clé
              </span>
              {!solved && (
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    setHelpOpen(false);
                  }}
                  className="text-[11px] font-bold text-[#7A9BB8] hover:text-[#1899D6]"
                >
                  Masquer (H)
                </button>
              )}
            </div>

            {card.help.formula && (
              <div className="rounded-xl bg-white border border-[#DCE8F8] py-2.5 px-3 text-center">
                <MathBlock latex={card.help.formula} displayMode={true} />
                {card.help.variables && card.help.variables.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11.5px] font-semibold text-[#667788]">
                    {card.help.variables.map((v, i) => (
                      <span key={i} className="inline-flex items-center gap-1">
                        <span className="font-bold text-[#1899D6]">
                          <MathBlock latex={v.symbol} displayMode={false} />
                        </span>
                        = {v.meaning}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <p className="text-[13.5px] font-bold leading-snug text-[#334155]">
              <RichText text={card.help.intuition} glossary={glossary} />
            </p>

            {card.help.hint && !solved && (
              <div>
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    setHintOpen((p) => !p);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1899D6] hover:underline"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {hintOpen ? 'Cacher l’indice' : 'Petit indice ?'}
                </button>
                {hintOpen && (
                  <p className="mt-1.5 rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-[#475569] border border-[#DCE8F8] animate-fade-slide">
                    <RichText text={card.help.hint} glossary={glossary} />
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          !solved && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => {
                  playPop();
                  setHelpOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#E5E3DC] bg-white px-4 py-2 text-xs font-extrabold text-[#1899D6] shadow-[0_2px_0_#E5E3DC] hover:bg-[#F4F9FF] active:translate-y-[1px] transition-all"
              >
                <Lightbulb className="h-4 w-4" />
                Besoin de la formule ? (H)
              </button>
            </div>
          )
        )}

        {/* Chunky Tactile 3D Duolingo Choice Buttons (shuffled!) */}
        <div className={`grid gap-3 ${useTwoCols ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
          {shuffledChoices.map((choice, idx) => {
            const isEliminated = eliminatedIds.includes(choice.id);
            const isCorrectShown = solved && choice.isCorrect;
            const isJustWrong = !solved && lastPickedId === choice.id && isEliminated;
            const isDimmed = solved && !choice.isCorrect && !isEliminated;

            let btnStyle =
              'border-[#E5E3DC] bg-white text-[#2B2A27] shadow-[0_4px_0_#E5E3DC] hover:border-[#84D8FF] hover:bg-[#F0FAFF] active:translate-y-[3px] active:shadow-none cursor-pointer';
            if (isCorrectShown) {
              btnStyle =
                'border-[#58CC02] bg-[#EFFFDF] text-[#2D6A00] shadow-[0_4px_0_#58CC02]';
            } else if (isEliminated) {
              btnStyle = `border-[#FFB8B8] bg-[#FFF5F5] text-[#B42318]/75 opacity-65 shadow-none line-through decoration-[#FF4B4B]/60 cursor-not-allowed ${
                isJustWrong ? 'animate-shake' : ''
              }`;
            } else if (isDimmed) {
              btnStyle = 'border-[#EFECE4] bg-[#FAF9F6] text-[#A39F95] opacity-55 shadow-none';
            }

            return (
              <button
                key={choice.id}
                type="button"
                disabled={solved || isEliminated}
                onClick={() => handleSelect(choice)}
                className={`group flex items-center gap-3.5 rounded-2xl border-2 px-4 py-4 text-left transition-all ${btnStyle}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-black ${
                    isCorrectShown
                      ? 'border-[#58CC02] bg-[#58CC02] text-white'
                      : isEliminated
                      ? 'border-[#FF4B4B] bg-[#FF4B4B] text-white'
                      : 'border-[#E5E3DC] bg-[#FAF9F6] text-[#8C887E] group-hover:border-[#1CB0F6] group-hover:text-[#1CB0F6]'
                  }`}
                >
                  {isEliminated ? '✕' : idx + 1}
                </span>

                <span className="flex-1 text-[15px] font-bold leading-snug">
                  <RichText text={choice.label} glossary={glossary} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* SLIDE-UP BOTTOM FEEDBACK DRAWER                                   */}
      {/* - Wrong try: stays on the card so user can pick another choice!   */}
      {/* - Solved: celebrates + shows "Continuer" button!                  */}
      {/* ================================================================= */}
      {lastPicked && (
        <div
          key={`${lastPicked.id}-${solved ? 'ok' : 'retry'}`}
          className={`fixed inset-x-0 bottom-0 z-40 border-t-2 animate-slide-up-drawer ${
            solved
              ? 'border-[#B8EC90] bg-[#D7FFB8]'
              : 'border-[#FFB8B8] bg-[#FFDFE0]'
          }`}
        >
          <div className="mx-auto max-w-[760px] px-5 pt-4 pb-[max(1.1rem,env(safe-area-inset-bottom))] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Verdict + specific feedback */}
              <div className="flex items-start gap-3.5 flex-1 min-w-[240px]">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-xs ${
                    solved ? 'text-[#58CC02]' : 'text-[#FF4B4B]'
                  }`}
                >
                  {solved ? (
                    <CheckCircle2 className="h-6 w-6 stroke-[2.8]" />
                  ) : (
                    <XCircle className="h-6 w-6 stroke-[2.8]" />
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`text-base sm:text-lg font-black ${
                        solved ? 'text-[#3E8E00]' : 'text-[#EA2B2B]'
                      }`}
                    >
                      {solved
                        ? !hadMistake
                          ? combo >= 3
                            ? `Incroyable ! Série ×${combo} 🔥`
                            : 'Super !'
                          : 'Bien rattrapé !'
                        : 'Pas tout à fait — réessaie !'}
                    </h3>
                    {solved && (
                      <span className="rounded-lg bg-white/80 px-2 py-0.5 text-xs font-black text-[#1899D6]">
                        +{hadMistake ? 5 : 15} XP
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-sm font-bold leading-snug mt-0.5 ${
                      solved ? 'text-[#2D6A00]' : 'text-[#B42318]'
                    }`}
                  >
                    <RichText text={lastPicked.feedback} glossary={glossary} />
                  </p>

                  {solved ? (
                    <button
                      type="button"
                      onClick={() => setDetailsOpen((p) => !p)}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-extrabold underline underline-offset-2 text-[#3E8E00]"
                    >
                      {detailsOpen ? 'Masquer le calcul' : 'Voir le calcul détaillé'}
                      {detailsOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  ) : (
                    <div className="mt-1.5 flex items-center gap-3 text-xs font-extrabold text-[#B42318]">
                      <span>Choisis une autre réponse ci-dessus ↑</span>
                      {!helpOpen && (
                        <button
                          type="button"
                          onClick={() => {
                            playPop();
                            setHelpOpen(true);
                          }}
                          className="rounded-lg bg-white/85 px-2.5 py-1 text-[#1899D6] hover:bg-white transition-colors"
                        >
                          💡 Voir la formule
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* CONTINUER button appears once the right answer is found */}
              {solved && (
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    onNext();
                  }}
                  className="w-full sm:w-auto rounded-2xl bg-[#58CC02] px-8 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-[0_4px_0_#46A302] hover:bg-[#4DB800] active:translate-y-[3px] active:shadow-none transition-all"
                >
                  {cardIndex + 1 < totalCards ? 'Continuer' : 'Voir le bilan'}
                </button>
              )}
            </div>

            {/* Expandable compact step-by-step resolution + Réflexe */}
            {solved && detailsOpen && (
              <div className="rounded-2xl bg-white/90 border border-black/10 p-4 space-y-2.5 animate-fade-slide max-h-[34vh] overflow-y-auto">
                <ol className="space-y-1.5 text-[13.5px] font-semibold text-[#2B2A27]">
                  {card.explanation.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-xs font-black text-[#8C887E] mt-0.5">
                        {i + 1}.
                      </span>
                      <span>
                        <RichText text={step} glossary={glossary} />
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="flex items-start gap-2 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3 py-2 text-xs font-bold text-[#78350F]">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F59F00] mt-0.5" />
                  <span>
                    <strong>Réflexe :</strong>{' '}
                    <RichText text={card.explanation.reflex} glossary={glossary} />
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
