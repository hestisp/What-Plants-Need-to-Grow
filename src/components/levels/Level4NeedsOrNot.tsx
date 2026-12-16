import React, { useEffect, useState } from 'react';
import { Volume2, ArrowRight, Sparkles } from 'lucide-react';
import { PipCharacter, PictureArt, PictureKind } from '../GardenArt';
import { pickEncouragement } from '../../types/game';
import { soundEngine } from '../../utils/audio';

interface Level4Props {
  onEarnStars: (amount: number, message?: string) => void;
  onComplete: () => void;
}

interface FlashCardItem {
  id: string;
  label: string;
  kind: PictureKind;
  isPlantNeed: boolean;
  yesText: string;
  noHint: string;
}

const CARDS: FlashCardItem[] = [
  {
    id: 'water',
    label: 'Water',
    kind: 'water',
    isPlantNeed: true,
    yesText: 'Water helps Pip drink and stay fresh!',
    noHint: 'Think! Plants get thirsty and need water to grow.',
  },
  {
    id: 'sunlight',
    label: 'Sunlight',
    kind: 'sunlight',
    isPlantNeed: true,
    yesText: 'Sunlight helps plants make food in their leaves!',
    noHint: 'Think! Plants love warm sunshine to grow tall.',
  },
  {
    id: 'air',
    label: 'Air',
    kind: 'air',
    isPlantNeed: true,
    yesText: 'Plants need fresh air every day!',
    noHint: 'Think! Just like us, plants need air to stay alive.',
  },
  {
    id: 'soil',
    label: 'Soil',
    kind: 'soil',
    isPlantNeed: true,
    yesText: 'Soil holds Pip’s roots and gives yummy nutrients!',
    noHint: 'Think! Where do plant roots grow?',
  },
  {
    id: 'toys',
    label: 'Toys',
    kind: 'toys',
    isPlantNeed: false,
    yesText: 'Plants do not play with toys!',
    noHint: 'Look closely! Can a plant play with toy blocks?',
  },
  {
    id: 'shoes',
    label: 'Shoes',
    kind: 'shoes',
    isPlantNeed: false,
    yesText: 'Haha! Plants have roots, not feet for shoes!',
    noHint: 'Think! Do plants have feet to wear shoes?',
  },
  {
    id: 'candy',
    label: 'Candy',
    kind: 'candy',
    isPlantNeed: false,
    yesText: 'Plants do not eat candy! They love water and sun.',
    noHint: 'Think! Does a plant eat lollipops?',
  },
  {
    id: 'television',
    label: 'A television',
    kind: 'television',
    isPlantNeed: false,
    yesText: 'Plants do not watch TV! They love the sunny garden.',
    noHint: 'Think! Does a plant need a television to grow?',
  },
];

export const Level4NeedsOrNot: React.FC<Level4Props> = ({ onEarnStars, onComplete }) => {
  const [cardIndex, setCardIndex] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'success' | 'retry';
    title: string;
    detail: string;
  }>({
    type: 'idle',
    title: 'Tap YES or NO!',
    detail: 'Help Pip sort what plants need.',
  });

  const currentCard = CARDS[cardIndex];
  const isLastCard = cardIndex === CARDS.length - 1;

  useEffect(() => {
    soundEngine.speak(`Does a plant need ${currentCard.label} to grow?`);
  }, [cardIndex, currentCard.label]);

  const handleAnswer = (answerYes: boolean) => {
    soundEngine.unlock();
    if (answeredCorrectly) return;

    if (answerYes === currentCard.isPlantNeed) {
      setAnsweredCorrectly(true);
      soundEngine.playCorrect();
      const cheer = pickEncouragement(cardIndex);
      setFeedback({
        type: 'success',
        title: cheer,
        detail: currentCard.yesText,
      });
      onEarnStars(1, cheer);
      soundEngine.speak(`${cheer} ${currentCard.yesText}`);
    } else {
      soundEngine.playTryAgain();
      const msg = "Oops! Let's try again!";
      setFeedback({
        type: 'retry',
        title: msg,
        detail: currentCard.noHint,
      });
      soundEngine.speak(`${msg} ${currentCard.noHint}`);
    }
  };

  const handleNextCard = () => {
    soundEngine.playClick();
    if (!isLastCard) {
      setCardIndex((prev) => prev + 1);
      setAnsweredCorrectly(false);
      setFeedback({
        type: 'idle',
        title: 'Tap YES or NO!',
        detail: 'Does a plant need this to grow?',
      });
    } else {
      soundEngine.playFanfare();
      onEarnStars(2, 'You are a Little Scientist!');
      onComplete();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-8">
      <div className="bg-white/95 rounded-3xl shadow-lg border-4 border-emerald-200 p-5 sm:p-8">
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-sm font-bold text-emerald-700 mb-1">
              Level 4 · Picture {cardIndex + 1} of {CARDS.length}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Does a plant need this to grow?
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              soundEngine.speak(`Does a plant need ${currentCard.label} to grow?`, true)
            }
            aria-label="Listen to question"
            className="shrink-0 flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm transition-transform active:scale-95 cursor-pointer border-2 border-amber-300"
          >
            <Volume2 className="w-5 h-5" />
            <span className="hidden sm:inline">Listen</span>
          </button>
        </div>

        {/* Center Flashcard */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 my-4">
          <div className="hidden md:block shrink-0">
            <PipCharacter
              mood={answeredCorrectly ? 'blooming' : feedback.type === 'retry' ? 'thinking' : 'happy'}
              className="w-40 h-40"
            />
          </div>

          <div className="flex-1 w-full max-w-md bg-gradient-to-b from-sky-50 to-amber-50 rounded-3xl border-4 border-sky-200 p-6 flex flex-col items-center shadow-inner">
            <div className={answeredCorrectly ? 'animate-happy-bounce' : 'animate-float-slow'}>
              <PictureArt kind={currentCard.kind} className="w-32 h-32 sm:w-36 sm:h-36" />
            </div>
            <h3 className="mt-3 text-3xl font-extrabold text-slate-900">{currentCard.label}</h3>
          </div>
        </div>

        {/* Big YES / NO Buttons */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-6 max-w-xl mx-auto">
          <button
            type="button"
            onClick={() => handleAnswer(true)}
            disabled={answeredCorrectly}
            className={`py-5 px-6 rounded-3xl border-4 text-2xl sm:text-3xl font-extrabold transition-all cursor-pointer shadow-md flex items-center justify-center gap-3 whitespace-nowrap focus-visible:outline-4 focus-visible:outline-amber-400 ${
              answeredCorrectly && currentCard.isPlantNeed
                ? 'bg-emerald-500 border-emerald-700 text-white scale-105'
                : answeredCorrectly
                ? 'bg-slate-100 border-slate-200 text-slate-400'
                : 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white hover:-translate-y-1 active:scale-95'
            }`}
          >
            <span>YES!</span>
            <span aria-hidden="true">🌱</span>
          </button>

          <button
            type="button"
            onClick={() => handleAnswer(false)}
            disabled={answeredCorrectly}
            className={`py-5 px-6 rounded-3xl border-4 text-2xl sm:text-3xl font-extrabold transition-all cursor-pointer shadow-md flex items-center justify-center gap-3 whitespace-nowrap focus-visible:outline-4 focus-visible:outline-amber-400 ${
              answeredCorrectly && !currentCard.isPlantNeed
                ? 'bg-rose-500 border-rose-700 text-white scale-105'
                : answeredCorrectly
                ? 'bg-slate-100 border-slate-200 text-slate-400'
                : 'bg-rose-500 hover:bg-rose-600 border-rose-700 text-white hover:-translate-y-1 active:scale-95'
            }`}
          >
            <span>NO!</span>
            <span aria-hidden="true">❌</span>
          </button>
        </div>

        {/* Immediate Feedback Box */}
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 rounded-2xl p-4 border-2 flex flex-col sm:flex-row items-center justify-between gap-4 ${
            feedback.type === 'success'
              ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
              : feedback.type === 'retry'
              ? 'bg-amber-100 border-amber-400 text-amber-950'
              : 'bg-sky-50 border-sky-200 text-sky-950'
          }`}
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <Sparkles className="w-6 h-6 shrink-0 text-amber-500" />
            <div>
              <p className="text-lg font-extrabold">{feedback.title}</p>
              <p className="text-sm font-semibold opacity-90">{feedback.detail}</p>
            </div>
          </div>

          {answeredCorrectly && (
            <button
              type="button"
              onClick={handleNextCard}
              className="shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-lg shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span>{isLastCard ? 'See My Trophy!' : 'Next Picture'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
