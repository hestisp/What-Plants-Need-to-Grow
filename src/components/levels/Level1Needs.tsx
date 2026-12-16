import React, { useEffect, useState } from 'react';
import { Volume2, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { PipCharacter, PictureArt, PictureKind } from '../GardenArt';
import { soundEngine } from '../../utils/audio';

interface Level1Props {
  onEarnStars: (amount: number, message?: string) => void;
  onComplete: () => void;
}

interface OptionItem {
  id: string;
  label: string;
  emoji: string;
  kind: PictureKind;
  isCorrect: boolean;
  hint: string;
}

const ROUND_ONE_OPTIONS: OptionItem[] = [
  {
    id: 'water',
    label: 'Water',
    emoji: '💧',
    kind: 'water',
    isCorrect: true,
    hint: 'Water helps Pip drink!',
  },
  {
    id: 'sunlight',
    label: 'Sunlight',
    emoji: '☀️',
    kind: 'sunlight',
    isCorrect: true,
    hint: 'Sunlight gives Pip warm energy!',
  },
  {
    id: 'air',
    label: 'Air',
    emoji: '🌬️',
    kind: 'air',
    isCorrect: true,
    hint: 'Fresh air helps Pip breathe!',
  },
  {
    id: 'soil',
    label: 'Soil',
    emoji: '🌱',
    kind: 'soil',
    isCorrect: true,
    hint: 'Soil holds Pip safely and feeds roots!',
  },
];

const ROUND_TWO_OPTIONS: OptionItem[] = [
  {
    id: 'water-2',
    label: 'Water',
    emoji: '💧',
    kind: 'water',
    isCorrect: true,
    hint: 'Plants love drinking water!',
  },
  {
    id: 'toys-2',
    label: 'Toys',
    emoji: '🧸',
    kind: 'toys',
    isCorrect: false,
    hint: 'Plants do not play with toys. Look for something from nature!',
  },
  {
    id: 'sunlight-2',
    label: 'Sunlight',
    emoji: '☀️',
    kind: 'sunlight',
    isCorrect: true,
    hint: 'Warm sunlight helps leaves grow green!',
  },
  {
    id: 'candy-2',
    label: 'Candy',
    emoji: '🍭',
    kind: 'candy',
    isCorrect: false,
    hint: 'Plants do not eat candy. Look for water or sunshine!',
  },
];

export const Level1Needs: React.FC<Level1Props> = ({ onEarnStars, onComplete }) => {
  const [round, setRound] = useState<1 | 2>(1);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'retry' | 'idle';
    message: string;
    hint?: string;
  }>({
    type: 'idle',
    message: 'Tap all the things a plant needs to grow!',
  });
  const [pipBounce, setPipBounce] = useState(false);

  const options = round === 1 ? ROUND_ONE_OPTIONS : ROUND_TWO_OPTIONS;
  const totalNeeded = options.filter((o) => o.isCorrect).length;
  const roundDone = foundIds.length === totalNeeded;

  useEffect(() => {
    const prompt =
      round === 1
        ? 'What does a plant need to grow? Tap all four pictures!'
        : 'Great! Now find only what a plant needs to grow!';
    soundEngine.speak(prompt);
  }, [round]);

  const handleSelect = (item: OptionItem) => {
    soundEngine.unlock();
    if (foundIds.includes(item.id)) return;

    if (item.isCorrect) {
      const nextFound = [...foundIds, item.id];
      setFoundIds(nextFound);
      setWrongId(null);
      setPipBounce(true);
      setTimeout(() => setPipBounce(false), 700);

      soundEngine.playCorrect();
      const msg = 'Great job! You found what plants need!';
      setFeedback({ type: 'success', message: msg, hint: item.hint });
      onEarnStars(1, msg);
      soundEngine.speak(msg);
    } else {
      setWrongId(item.id);
      soundEngine.playTryAgain();
      const msg = "Oops! Let's try again!";
      setFeedback({ type: 'retry', message: msg, hint: item.hint });
      soundEngine.speak(`${msg} ${item.hint}`);
    }
  };

  const handleNextRoundOrLevel = () => {
    soundEngine.playClick();
    if (round === 1) {
      setRound(2);
      setFoundIds([]);
      setWrongId(null);
      setFeedback({
        type: 'idle',
        message: 'Pick ONLY the things a plant needs to grow!',
      });
    } else {
      onEarnStars(1, 'Well Done!');
      onComplete();
    }
  };

  const hasWater = foundIds.some((id) => id.startsWith('water'));
  const hasSun = foundIds.some((id) => id.startsWith('sunlight'));
  const hasAir = foundIds.some((id) => id.startsWith('air'));

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-8">
      {/* Main Question Banner */}
      <div className="bg-white/95 rounded-3xl shadow-lg border-4 border-emerald-200 p-5 sm:p-7">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Left: Pip Plant Character */}
          <div className="flex flex-col items-center justify-center shrink-0 bg-sky-50 rounded-3xl p-5 border-2 border-sky-200 w-full md:w-64">
            <div className={pipBounce ? 'animate-happy-bounce' : ''}>
              <PipCharacter
                mood={roundDone ? 'blooming' : 'happy'}
                className="w-40 h-40 sm:w-44 sm:h-44"
                showWaterEffect={hasWater}
                showSunEffect={hasSun}
                showAirEffect={hasAir}
              />
            </div>
            <p className="mt-1 text-base font-bold text-emerald-800">Pip the Little Plant</p>
          </div>

          {/* Right: Question & Options */}
          <div className="flex-1 w-full">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-sm font-bold text-emerald-700 mb-1">
                  Level 1 · Part {round} of 2 · Found {foundIds.length} of {totalNeeded}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  What does a plant need to grow?
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  soundEngine.speak('What does a plant need to grow? Tap the pictures!', true)
                }
                aria-label="Listen to question"
                className="shrink-0 flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm transition-transform active:scale-95 cursor-pointer border-2 border-amber-300"
              >
                <Volume2 className="w-5 h-5" />
                <span className="hidden sm:inline">Listen</span>
              </button>
            </div>

            {/* 4 Large Picture Options */}
            <div className="grid grid-cols-2 gap-4">
              {options.map((item) => {
                const isSelected = foundIds.includes(item.id);
                const isWrong = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    disabled={isSelected}
                    className={`group relative flex flex-col items-center justify-center p-4 sm:p-5 rounded-3xl border-4 transition-all duration-150 cursor-pointer min-h-[144px] sm:min-h-[164px] focus-visible:outline-4 focus-visible:outline-amber-400 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 shadow-md scale-[0.99]'
                        : isWrong
                        ? 'bg-rose-50 border-rose-400 animate-gentle-wiggle'
                        : 'bg-amber-50/70 hover:bg-amber-100/80 border-amber-200 hover:border-amber-400 hover:-translate-y-1 shadow-sm active:scale-95'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 text-emerald-600 animate-star-pop">
                        <CheckCircle2 className="w-7 h-7 fill-emerald-100" />
                      </div>
                    )}

                    <PictureArt kind={item.kind} className="w-20 h-20 sm:w-24 sm:h-24 mb-2" />

                    <span className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2 whitespace-nowrap">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.emoji}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feedback Banner */}
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 rounded-2xl p-4 border-2 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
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
                  <p className="text-lg font-extrabold">{feedback.message}</p>
                  {feedback.hint && <p className="text-sm font-semibold opacity-90">{feedback.hint}</p>}
                </div>
              </div>

              {roundDone && (
                <button
                  type="button"
                  onClick={handleNextRoundOrLevel}
                  className="shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
                >
                  <span>{round === 1 ? 'Keep Going!' : 'Next Level'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
