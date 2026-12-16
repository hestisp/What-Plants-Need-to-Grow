import React, { useEffect, useState } from 'react';
import { Volume2, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { PipCharacter, PictureArt, PictureKind } from '../GardenArt';
import { soundEngine } from '../../utils/audio';

interface Level3Props {
  onEarnStars: (amount: number, message?: string) => void;
  onComplete: () => void;
}

interface NeedChoice {
  id: string;
  label: string;
  kind: PictureKind;
}

const CARE_CHOICES: NeedChoice[] = [
  { id: 'water', label: 'Water', kind: 'water' },
  { id: 'sunlight', label: 'Sunlight', kind: 'sunlight' },
  { id: 'air', label: 'Air', kind: 'air' },
  { id: 'soil', label: 'Soil', kind: 'soil' },
];

export const Level3Healthy: React.FC<Level3Props> = ({ onEarnStars, onComplete }) => {
  const [phase, setPhase] = useState<'CHOOSE_HEALTHY' | 'CHOOSE_CARE'>('CHOOSE_HEALTHY');
  const [wrongPlantClicked, setWrongPlantClicked] = useState(false);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'success' | 'retry';
    text: string;
  }>({
    type: 'idle',
    text: 'Look closely at both plants and tap the healthy one!',
  });

  useEffect(() => {
    if (phase === 'CHOOSE_HEALTHY') {
      soundEngine.speak('Which plant looks healthy? Tap Plant A or Plant B.');
    } else {
      soundEngine.speak('Great job! What does the plant need to stay healthy? Tap all four!');
    }
  }, [phase]);

  const handlePickPlant = (plant: 'A' | 'B') => {
    soundEngine.unlock();
    if (plant === 'A') {
      soundEngine.playCorrect();
      onEarnStars(1, 'Fantastic!');
      setWrongPlantClicked(false);
      setPhase('CHOOSE_CARE');
      setFeedback({
        type: 'success',
        text: 'Fantastic! Plant A has fresh green leaves! Now pick what it needs to stay healthy.',
      });
    } else {
      setWrongPlantClicked(true);
      soundEngine.playTryAgain();
      const msg = "Oops! Let's try again! Plant B has dry, droopy leaves. Look for bright green leaves!";
      setFeedback({ type: 'retry', text: msg });
      soundEngine.speak(msg);
    }
  };

  const handlePickCare = (choice: NeedChoice) => {
    soundEngine.unlock();
    if (selectedNeeds.includes(choice.id)) return;

    const next = [...selectedNeeds, choice.id];
    setSelectedNeeds(next);
    soundEngine.playCorrect();
    const msg = `Yes! Plants need ${choice.label.toLowerCase()} to stay healthy!`;
    setFeedback({ type: 'success', text: msg });
    onEarnStars(1, 'Well Done!');
    soundEngine.speak(msg);
  };

  const allCareSelected = selectedNeeds.length === CARE_CHOICES.length;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-8">
      <div className="bg-white/95 rounded-3xl shadow-lg border-4 border-emerald-200 p-5 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-sm font-bold text-emerald-700 mb-1">
              Level 3 · {phase === 'CHOOSE_HEALTHY' ? 'Part 1 of 2' : 'Part 2 of 2'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {phase === 'CHOOSE_HEALTHY'
                ? 'Which plant looks healthy?'
                : 'What does the plant need to stay healthy?'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              soundEngine.speak(
                phase === 'CHOOSE_HEALTHY'
                  ? 'Which plant looks healthy?'
                  : 'What does the plant need to stay healthy?',
                true
              )
            }
            aria-label="Listen to question"
            className="shrink-0 flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm transition-transform active:scale-95 cursor-pointer border-2 border-amber-300"
          >
            <Volume2 className="w-5 h-5" />
            <span className="hidden sm:inline">Listen</span>
          </button>
        </div>

        {phase === 'CHOOSE_HEALTHY' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Plant A: Healthy */}
            <button
              type="button"
              onClick={() => handlePickPlant('A')}
              className="flex flex-col items-center justify-center p-6 rounded-3xl border-4 border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100/80 hover:border-emerald-500 transition-all hover:-translate-y-1 active:scale-95 cursor-pointer shadow-sm focus-visible:outline-4 focus-visible:outline-amber-400"
            >
              <PipCharacter mood="happy" className="w-48 h-48 sm:w-52 sm:h-52" />
              <span className="mt-3 text-2xl font-extrabold text-emerald-900">Plant A</span>
              <span className="text-base font-semibold text-emerald-800">
                Bright green fresh leaves
              </span>
            </button>

            {/* Plant B: Wilted */}
            <button
              type="button"
              onClick={() => handlePickPlant('B')}
              className={`flex flex-col items-center justify-center p-6 rounded-3xl border-4 transition-all hover:-translate-y-1 active:scale-95 cursor-pointer shadow-sm focus-visible:outline-4 focus-visible:outline-amber-400 ${
                wrongPlantClicked
                  ? 'border-rose-400 bg-rose-50 animate-gentle-wiggle'
                  : 'border-amber-200 bg-amber-50/60 hover:bg-amber-100/70 hover:border-amber-400'
              }`}
            >
              <PipCharacter mood="wilted" className="w-48 h-48 sm:w-52 sm:h-52" />
              <span className="mt-3 text-2xl font-extrabold text-slate-900">Plant B</span>
              <span className="text-base font-semibold text-slate-700">
                Dry, droopy leaves
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-emerald-50 rounded-3xl p-5 border-2 border-emerald-200 flex flex-col items-center shrink-0 w-full md:w-64">
              <PipCharacter
                mood={allCareSelected ? 'blooming' : 'happy'}
                className="w-44 h-44"
                showWaterEffect={selectedNeeds.includes('water')}
                showSunEffect={selectedNeeds.includes('sunlight')}
                showAirEffect={selectedNeeds.includes('air')}
              />
              <p className="text-base font-extrabold text-emerald-900 mt-1">Healthy Plant A</p>
            </div>

            <div className="flex-1 w-full grid grid-cols-2 gap-4">
              {CARE_CHOICES.map((choice) => {
                const isPicked = selectedNeeds.includes(choice.id);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handlePickCare(choice)}
                    disabled={isPicked}
                    className={`relative flex flex-col items-center justify-center p-5 rounded-3xl border-4 transition-all cursor-pointer min-h-[144px] focus-visible:outline-4 focus-visible:outline-amber-400 ${
                      isPicked
                        ? 'bg-emerald-50 border-emerald-500 shadow-md'
                        : 'bg-sky-50 hover:bg-sky-100 border-sky-200 hover:border-sky-400 hover:-translate-y-1 active:scale-95'
                    }`}
                  >
                    {isPicked && (
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 fill-emerald-100 absolute top-3 right-3 animate-star-pop" />
                    )}
                    <PictureArt kind={choice.kind} className="w-20 h-20 mb-2" />
                    <span className="text-xl font-extrabold text-slate-900 whitespace-nowrap">
                      {choice.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Feedback Banner */}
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
            <p className="text-lg font-extrabold">{feedback.text}</p>
          </div>

          {phase === 'CHOOSE_CARE' && allCareSelected && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onComplete();
              }}
              className="shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span>Next Level</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
