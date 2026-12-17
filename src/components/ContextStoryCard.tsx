import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Coins } from 'lucide-react';
import type { ExerciseGroup } from '../types/schema';
import { playPop, playFanfare } from '../utils/sounds';

interface ContextStoryCardProps {
  exercise: ExerciseGroup;
  onStartQuestions: () => void;
  isModal?: boolean;
}

interface StoryStep {
  title: string;
  speaker: {
    name: string;
    avatarImg: string;
    bubbleBg: string;
    bubbleBorder: string;
    quote: string;
  };
}

const TD1_STEPS: StoryStep[] = [
  {
    title: '1. Au départ : une boîte à 100 M€',
    speaker: {
      name: 'Le PDG',
      avatarImg: './assets/mascot-happy.jpg',
      bubbleBg: 'bg-white',
      bubbleBorder: 'border-[#E5E3DC]',
      quote:
        'Notre entreprise vaut 100 M€. Elle est découpée en 1 million de petites parts à 100 € chacune !',
    },
  },
  {
    title: '2. On lève +25 M€… à prix réduit !',
    speaker: {
      name: 'L’actionnaire (90 actions)',
      avatarImg: './assets/mascot-think.jpg',
      bubbleBg: 'bg-[#FFF8EB]',
      bubbleBorder: 'border-[#FFD88A]',
      quote:
        'Attends ! Tu vends des nouvelles actions à 75 € alors que les miennes valent 100 € ?! Je vais perdre de l’argent !',
    },
  },
  {
    title: '3. La parade : le ticket VIP (DPS)',
    speaker: {
      name: 'Le PDG',
      avatarImg: './assets/mascot-happy.jpg',
      bubbleBg: 'bg-[#F2FFE8]',
      bubbleBorder: 'border-[#B8EC90]',
      quote:
        'Pas du tout ! Chaque ancienne action reçoit 1 ticket DPS. Tu peux l’utiliser pour acheter à 75 €, ou le revendre pour compenser la baisse !',
    },
  },
];

const TD2_STEPS: StoryStep[] = [
  {
    title: '1. Ramsay Santé : bourse vs bilan',
    speaker: {
      name: 'Le DAF de Ramsay',
      avatarImg: './assets/mascot-think.jpg',
      bubbleBg: 'bg-white',
      bubbleBorder: 'border-[#E5E3DC]',
      quote:
        'En bourse on vaut 1 595 M€ (75,958 M actions à 21 €), mais nos capitaux propres au bilan ne font que 470 M€. Il nous faut du cash !',
    },
  },
  {
    title: '2. Une levée géante de +625,1 M€',
    speaker: {
      name: 'Le nouvel investisseur',
      avatarImg: './assets/mascot-happy.jpg',
      bubbleBg: 'bg-[#FFF8EB]',
      bubbleBorder: 'border-[#FFD88A]',
      quote:
        'J’achète 1 action nouvelle à 16,46 € pour 2 anciennes. Voyons quelle part du capital et du bilan j’obtiens vraiment !',
    },
  },
];

export const ContextStoryCard: React.FC<ContextStoryCardProps> = ({
  exercise,
  onStartQuestions,
  isModal = false,
}) => {
  const steps = exercise.sceneId === 'td1-capital-raise' ? TD1_STEPS : TD2_STEPS;
  const [stepIdx, setStepIdx] = useState(0);
  const current = steps[stepIdx];
  const isLast = stepIdx === steps.length - 1;
  const isTd1 = exercise.sceneId === 'td1-capital-raise';

  return (
    <div className="w-full max-w-[680px] mx-auto px-4 pt-4 pb-12 animate-fade-slide">
      <div className="rounded-3xl border-2 border-[#E5E3DC] bg-white p-6 sm:p-8 shadow-[0_6px_0_#EAE8E1] space-y-6">
        {/* Progress dots */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-widest text-[#1CB0F6]">
            {exercise.badge} · En 10 secondes
          </span>
          <div className="flex items-center gap-2">
            {steps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  playPop();
                  setStepIdx(i);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  i === stepIdx
                    ? 'w-9 bg-[#58CC02]'
                    : i < stepIdx
                    ? 'w-2.5 bg-[#B8EC90]'
                    : 'w-2.5 bg-[#E5E3DC]'
                }`}
                aria-label={`Étape ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Big punchy title */}
        <h2 className="text-2xl sm:text-[26px] font-black text-[#2B2A27] text-center leading-tight">
          {current.title}
        </h2>

        {/* Richly Illustrated Visual Stage */}
        <div className="relative rounded-3xl bg-[#F8F7F4] border-2 border-[#EFECE4] p-5 sm:p-6 min-h-[260px] flex flex-col items-center justify-center gap-4 overflow-hidden">
          {isTd1 ? (
            <>
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                {/* 3D Clay Company Building */}
                <div className="flex flex-col items-center animate-pop-in">
                  <img
                    src="./assets/hero-company.jpg"
                    alt="Entreprise 100 M€"
                    className="h-32 w-32 sm:h-36 sm:w-36 object-contain sticker-blend select-none"
                  />
                  <span className="-mt-1 rounded-2xl bg-white border-2 border-[#58CC02] px-4 py-1 font-mono text-lg font-black text-[#2B2A27] shadow-[0_3px_0_#C5E8A8]">
                    100 M€
                  </span>
                </div>

                {/* Step 2 & 3: +25 M€ & 75€ tiles */}
                {stepIdx >= 1 && (
                  <div className="flex flex-col items-center gap-2 animate-pop-in">
                    <div className="inline-flex items-center gap-2 rounded-2xl bg-[#1CB0F6] px-4 py-2 font-mono text-lg font-black text-white shadow-[0_4px_0_#1899D6]">
                      <Coins className="h-5 w-5" />
                      +25 M€
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      {['75 €', '75 €', '…', '75 €'].map((val, i) => (
                        <span
                          key={i}
                          className="rounded-xl border-2 border-[#1CB0F6] bg-white px-2.5 py-1.5 font-mono text-xs font-black text-[#1899D6] shadow-[0_2px_0_#BAE6FD] animate-pop-in"
                          style={{ animationDelay: `${i * 60}ms` }}
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                    <span className="text-[11px] font-extrabold text-[#1899D6]">
                      Nouvelles actions décotées
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom row: 1M old shares at 100€ */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <span className="rounded-xl bg-[#58CC02] px-2.5 py-1 font-mono text-xs font-black text-white">
                  1 M ×
                </span>
                {['100 €', '100 €', '100 €', '…', '100 €'].map((val, i) => (
                  <span
                    key={i}
                    className="relative rounded-xl border-2 border-[#8CE04B] bg-white px-3 py-1.5 font-mono text-xs font-black text-[#3E8E00] shadow-[0_2px_0_#C5E8A8] animate-pop-in"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    {val}
                    {stepIdx === 2 && val !== '…' && (
                      <span
                        className="absolute -top-3 -right-2 rounded-lg bg-[#FFC800] px-1.5 py-0.5 font-sans text-[9px] font-black text-white shadow-[0_2px_0_#E5A800] animate-pop-in"
                        style={{ animationDelay: `${i * 75}ms` }}
                      >
                        DPS
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 w-full">
              <img
                src="./assets/hero-hospital.jpg"
                alt="Ramsay Santé"
                className="h-36 w-36 object-contain sticker-blend select-none animate-pop-in"
              />
              <div className="flex-1 min-w-[220px] max-w-[320px] space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-extrabold mb-1">
                    <span>Bourse (V₀)</span>
                    <span className="font-mono text-[#1CB0F6]">1 595 M€</span>
                  </div>
                  <div className="h-4 rounded-full bg-[#E0F2FE] overflow-hidden">
                    <div className="h-full w-full rounded-full bg-[#1CB0F6]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-extrabold mb-1">
                    <span>Bilan CP (C₀)</span>
                    <span className="font-mono text-[#58CC02]">470 M€</span>
                  </div>
                  <div className="h-4 rounded-full bg-[#EFFFDF] overflow-hidden">
                    <div className="h-full w-[30%] rounded-full bg-[#58CC02]" />
                  </div>
                </div>
                {stepIdx >= 1 && (
                  <div className="animate-pop-in">
                    <div className="flex justify-between text-xs font-extrabold mb-1">
                      <span>Levée (1 pour 2)</span>
                      <span className="font-mono text-[#FF9600]">+625,1 M€</span>
                    </div>
                    <div className="h-4 rounded-full bg-[#FFF4E0] overflow-hidden">
                      <div className="h-full w-[40%] rounded-full bg-[#FF9600]" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mascot Speech Bubble */}
        <div
          key={stepIdx}
          className={`flex items-center gap-4 rounded-2xl border-2 p-4 animate-fade-slide ${current.speaker.bubbleBg} ${current.speaker.bubbleBorder}`}
        >
          <img
            src={current.speaker.avatarImg}
            alt={current.speaker.name}
            className="h-14 w-14 shrink-0 rounded-2xl object-cover sticker-blend select-none"
          />
          <div>
            <div className="text-[11px] font-black uppercase tracking-wider text-[#7A776E]">
              {current.speaker.name}
            </div>
            <p className="text-[15px] font-bold leading-snug text-[#2B2A27] mt-0.5">
              « {current.speaker.quote} »
            </p>
          </div>
        </div>

        {/* Chunky 3D Navigation Buttons */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => {
              playPop();
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#E5E3DC] bg-white px-4 py-2.5 text-xs font-extrabold text-[#7A776E] shadow-[0_3px_0_#E5E3DC] hover:bg-[#FAF9F6] disabled:opacity-35 disabled:cursor-not-allowed active:translate-y-[2px] active:shadow-none transition-all"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retour
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={() => {
                playPop();
                setStepIdx((i) => Math.min(steps.length - 1, i + 1));
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1CB0F6] px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[0_4px_0_#1899D6] hover:bg-[#14A1E6] active:translate-y-[3px] active:shadow-none transition-all"
            >
              Suivant
              <ArrowRight className="h-4 w-4 stroke-[3]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playFanfare();
                onStartQuestions();
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#58CC02] px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[0_4px_0_#46A302] hover:bg-[#4DB800] active:translate-y-[3px] active:shadow-none transition-all"
            >
              {isModal ? 'Revenir à la question' : 'C’est parti !'}
              <ArrowRight className="h-4 w-4 stroke-[3]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
