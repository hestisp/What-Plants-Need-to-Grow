import React, { useEffect, useState } from 'react';
import { Volume2, Check, ArrowRight, Hand } from 'lucide-react';
import { PipCharacter, PipMood, PictureArt, PictureKind } from '../GardenArt';
import { soundEngine } from '../../utils/audio';

interface Level2Props {
  onEarnStars: (amount: number, message?: string) => void;
  onComplete: () => void;
}

interface PlantingStep {
  stepNumber: number;
  id: 'seed' | 'water' | 'sunlight' | 'air';
  title: string;
  shortAction: string;
  kind: PictureKind;
  successMsg: string;
}

const STEPS: PlantingStep[] = [
  {
    stepNumber: 1,
    id: 'seed',
    title: 'Put the seed into the soil.',
    shortAction: '1. Plant Seed',
    kind: 'seed',
    successMsg: 'Yay! The little seed is cozy in the soil!',
  },
  {
    stepNumber: 2,
    id: 'water',
    title: 'Give the seed some water.',
    shortAction: '2. Add Water',
    kind: 'water',
    successMsg: 'Splash! The seed drinks water and starts to sprout!',
  },
  {
    stepNumber: 3,
    id: 'sunlight',
    title: 'Place the plant under the sunlight.',
    shortAction: '3. Give Sunlight',
    kind: 'sunlight',
    successMsg: 'Warm sunshine helps Pip grow green leaves!',
  },
  {
    stepNumber: 4,
    id: 'air',
    title: 'Make sure the plant gets air.',
    shortAction: '4. Fresh Air',
    kind: 'air',
    successMsg: 'Wow! You helped Pip grow!',
  },
];

export const Level2GrowPip: React.FC<Level2Props> = ({ onEarnStars, onComplete }) => {
  const [completedStep, setCompletedStep] = useState(0); // 0 to 4
  const [draggedStepId, setDraggedStepId] = useState<string | null>(null);
  const [isOverGarden, setIsOverGarden] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'success' | 'retry';
    text: string;
  }>({
    type: 'idle',
    text: 'Drag a helper to the pot, or tap Step 1 to start!',
  });
  const [bounce, setBounce] = useState(false);

  const allDone = completedStep === 4;
  const currentStepObj = STEPS[completedStep];

  useEffect(() => {
    soundEngine.speak(
      'Help Pip grow! Drag each helper onto the garden pot, or tap the steps in order from 1 to 4.'
    );
  }, []);

  const pipMood: PipMood =
    completedStep === 0
      ? 'seed'
      : completedStep === 1
      ? 'seed'
      : completedStep === 2
      ? 'sprouting'
      : completedStep === 3
      ? 'happy'
      : 'blooming';

  const handleStepAttempt = (step: PlantingStep) => {
    soundEngine.unlock();
    if (step.stepNumber <= completedStep) return;

    if (step.stepNumber === completedStep + 1) {
      const nextStep = completedStep + 1;
      setCompletedStep(nextStep);
      setBounce(true);
      setTimeout(() => setBounce(false), 700);

      if (nextStep === 4) {
        soundEngine.playFanfare();
        setFeedback({ type: 'success', text: 'Wow! You helped Pip grow!' });
        onEarnStars(2, 'Wow! You helped Pip grow!');
        soundEngine.speak('Wow! You helped Pip grow! Look at the beautiful flowers!');
      } else {
        soundEngine.playCorrect();
        setFeedback({ type: 'success', text: step.successMsg });
        soundEngine.speak(step.successMsg);
      }
    } else {
      soundEngine.playTryAgain();
      const needed = STEPS[completedStep];
      const msg = `Oops! Let's try again! Do Step ${needed.stepNumber} first: ${needed.title}`;
      setFeedback({ type: 'retry', text: msg });
      soundEngine.speak(msg);
    }
  };

  const handleDropOnPot = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOverGarden(false);
    const id = e.dataTransfer.getData('text/plain') || draggedStepId;
    const found = STEPS.find((s) => s.id === id);
    if (found) {
      handleStepAttempt(found);
    }
    setDraggedStepId(null);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-8">
      <div className="bg-white/95 rounded-3xl shadow-lg border-4 border-emerald-200 p-5 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-sm font-bold text-emerald-700 mb-1">
              Level 2 · Step {Math.min(completedStep + 1, 4)} of 4
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Help Pip Grow!
            </h2>
            <p className="text-base font-semibold text-slate-600 mt-1">
              {allDone
                ? 'Pip grew into a beautiful blooming flower!'
                : `Next step: ${currentStepObj.title}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              soundEngine.speak(
                allDone
                  ? 'Wow! You helped Pip grow!'
                  : `Help Pip grow! Next step: ${currentStepObj.title}`,
                true
              )
            }
            aria-label="Listen to instructions"
            className="shrink-0 flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm transition-transform active:scale-95 cursor-pointer border-2 border-amber-300"
          >
            <Volume2 className="w-5 h-5" />
            <span className="hidden sm:inline">Listen</span>
          </button>
        </div>

        {/* Two-Zone Interactive Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Garden Drop Stage */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsOverGarden(true);
            }}
            onDragLeave={() => setIsOverGarden(false)}
            onDrop={handleDropOnPot}
            className={`lg:col-span-6 rounded-3xl border-4 border-dashed p-6 flex flex-col items-center justify-center min-h-[300px] transition-all ${
              isOverGarden
                ? 'bg-emerald-100 border-emerald-500 scale-[1.01]'
                : allDone
                ? 'bg-gradient-to-b from-sky-100 to-emerald-100 border-emerald-400 border-solid'
                : 'bg-gradient-to-b from-sky-50 to-emerald-50 border-sky-300'
            }`}
          >
            <div className={bounce ? 'animate-happy-bounce' : ''}>
              {completedStep === 0 ? (
                /* Empty Soil Pot waiting for Seed */
                <svg viewBox="0 0 240 240" className="w-52 h-52 drop-shadow-md" role="img" aria-label="Flower pot with soil waiting for a seed">
                  <path
                    d="M68 160 L172 160 L158 220 C157 224 153 226 149 226 L91 226 C87 226 83 224 82 220 Z"
                    fill="#EA7C47"
                    stroke="#7C2D12"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <rect x="58" y="144" width="124" height="22" rx="8" fill="#FB923C" stroke="#7C2D12" strokeWidth="4" />
                  <ellipse cx="120" cy="144" rx="52" ry="11" fill="#6D4C41" stroke="#4E342E" strokeWidth="3" />
                  <text x="120" y="108" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="800">
                    Drop Seed Here!
                  </text>
                  <path d="M120 116 L120 132 M112 125 L120 134 L128 125" fill="none" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <PipCharacter
                  mood={pipMood}
                  className="w-52 h-52 sm:w-56 sm:h-56"
                  showWaterEffect={completedStep >= 2}
                  showSunEffect={completedStep >= 3}
                  showAirEffect={completedStep >= 4}
                />
              )}
            </div>

            {!allDone && (
              <div className="mt-2 flex items-center gap-2 text-sm font-bold text-sky-800">
                <Hand className="w-4 h-4" />
                <span>Drag helpers here or tap a card!</span>
              </div>
            )}
          </div>

          {/* 4 Interactive Step Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STEPS.map((step) => {
              const isDone = step.stepNumber <= completedStep;
              const isNext = step.stepNumber === completedStep + 1;

              return (
                <button
                  key={step.id}
                  type="button"
                  draggable={!isDone}
                  onDragStart={(e) => {
                    setDraggedStepId(step.id);
                    e.dataTransfer.setData('text/plain', step.id);
                  }}
                  onClick={() => handleStepAttempt(step)}
                  disabled={isDone}
                  className={`relative flex flex-col items-center justify-center p-4 rounded-3xl border-4 transition-all cursor-pointer min-h-[150px] focus-visible:outline-4 focus-visible:outline-amber-400 ${
                    isDone
                      ? 'bg-emerald-50 border-emerald-500 opacity-90'
                      : isNext
                      ? 'bg-amber-50 border-amber-400 hover:bg-amber-100 shadow-md hover:-translate-y-1 active:scale-95'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {isDone && (
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-star-pop">
                      <Check className="w-5 h-5 stroke-[3]" />
                    </span>
                  )}

                  <PictureArt kind={step.kind} className="w-20 h-20 mb-2" />
                  <span className="text-lg font-extrabold text-slate-900 whitespace-nowrap">
                    {step.shortAction}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 text-center mt-1">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Status & Next Level Bar */}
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
          <p className="text-lg font-extrabold text-center sm:text-left">{feedback.text}</p>

          {allDone && (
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
