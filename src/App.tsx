import React, { useEffect, useState } from 'react';
import {
  Home,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  Music,
  Play,
} from 'lucide-react';
import { GameScreen } from './types/game';
import { GardenBackdrop, PipCharacter, PictureArt } from './components/GardenArt';
import { Level1Needs } from './components/levels/Level1Needs';
import { Level2GrowPip } from './components/levels/Level2GrowPip';
import { Level3Healthy } from './components/levels/Level3Healthy';
import { Level4NeedsOrNot } from './components/levels/Level4NeedsOrNot';
import { RewardScreen } from './components/RewardScreen';
import { soundEngine } from './utils/audio';

const SCREEN_ORDER: GameScreen[] = [
  'HOME',
  'LEVEL_1',
  'LEVEL_2',
  'LEVEL_3',
  'LEVEL_4',
  'REWARD',
];

const LEVEL_CARDS = [
  {
    screen: 'LEVEL_1' as GameScreen,
    num: 1,
    title: 'What Plants Need',
    desc: 'Find water, sun, air, and soil',
    kind: 'water' as const,
    bg: 'bg-sky-50 border-sky-300 hover:border-sky-500',
  },
  {
    screen: 'LEVEL_2' as GameScreen,
    num: 2,
    title: 'Help Pip Grow',
    desc: 'Plant a seed step by step',
    kind: 'seed' as const,
    bg: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500',
  },
  {
    screen: 'LEVEL_3' as GameScreen,
    num: 3,
    title: 'Healthy Plant',
    desc: 'Spot the happy green plant',
    kind: 'sunlight' as const,
    bg: 'bg-amber-50 border-amber-300 hover:border-amber-500',
  },
  {
    screen: 'LEVEL_4' as GameScreen,
    num: 4,
    title: 'Yes or No Game',
    desc: 'Does a plant need it?',
    kind: 'soil' as const,
    bg: 'bg-pink-50 border-pink-300 hover:border-pink-500',
  },
];

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('HOME');
  const [stars, setStars] = useState(0);
  const [starBump, setStarBump] = useState(false);
  const [floatingStarMsg, setFloatingStarMsg] = useState<string | null>(null);
  const [musicOn, setMusicOn] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [restartSeed, setRestartSeed] = useState(0);

  useEffect(() => {
    return () => {
      soundEngine.stopMusic();
      soundEngine.stopSpeech();
    };
  }, []);

  const handleEarnStars = (amount: number, message?: string) => {
    setStars((prev) => prev + amount);
    setStarBump(true);
    soundEngine.playStar();
    setTimeout(() => setStarBump(false), 550);

    if (message) {
      setFloatingStarMsg(`+${amount} ★ ${message}`);
      setTimeout(() => setFloatingStarMsg(null), 1800);
    }
  };

  const currentIdx = SCREEN_ORDER.indexOf(screen);

  const goToScreen = (next: GameScreen) => {
    soundEngine.unlock();
    soundEngine.playClick();
    soundEngine.stopSpeech();
    setScreen(next);
  };

  const handleBack = () => {
    if (currentIdx > 0) {
      goToScreen(SCREEN_ORDER[currentIdx - 1]);
    }
  };

  const handleNext = () => {
    if (currentIdx < SCREEN_ORDER.length - 1) {
      goToScreen(SCREEN_ORDER[currentIdx + 1]);
    }
  };

  const handleRestartGame = () => {
    soundEngine.unlock();
    soundEngine.playClick();
    soundEngine.stopSpeech();
    setStars(0);
    setFloatingStarMsg(null);
    setRestartSeed((s) => s + 1);
    setScreen('LEVEL_1');
  };

  const toggleMusic = () => {
    soundEngine.unlock();
    const next = !musicOn;
    setMusicOn(next);
    soundEngine.setMusicEnabled(next);
  };

  const toggleVoice = () => {
    const next = !voiceOn;
    setVoiceOn(next);
    soundEngine.setVoiceEnabled(next);
  };

  const levelTitle =
    screen === 'HOME'
      ? 'Little Plant Heroes'
      : screen === 'LEVEL_1'
      ? 'Level 1 of 4'
      : screen === 'LEVEL_2'
      ? 'Level 2 of 4'
      : screen === 'LEVEL_3'
      ? 'Level 3 of 4'
      : screen === 'LEVEL_4'
      ? 'Level 4 of 4'
      : 'Plant Scientist Award';

  return (
    <div className="min-h-screen flex flex-col relative">
      <GardenBackdrop />

      {/* Top Navigation & Star Counter Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b-2 border-emerald-200 px-3 sm:px-6 py-2.5 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Left Navigation Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goToScreen('HOME')}
              aria-label="Home"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>

            {screen !== 'HOME' && (
              <button
                type="button"
                onClick={handleBack}
                aria-label="Back"
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}

            {screen !== 'REWARD' && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next"
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleRestartGame}
              aria-label="Restart game"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden md:inline">Restart</span>
            </button>
          </div>

          {/* Center Title */}
          <div className="hidden lg:block text-center">
            <span className="font-display text-lg font-extrabold text-emerald-900 whitespace-nowrap">
              {levelTitle}
            </span>
          </div>

          {/* Right Audio Controls + Star Counter */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleVoice}
              aria-label={voiceOn ? 'Mute voice narration' : 'Enable voice narration'}
              title={voiceOn ? 'Voice On' : 'Voice Off'}
              className={`p-2.5 rounded-xl border-2 cursor-pointer transition-colors ${
                voiceOn
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-slate-100 border-slate-300 text-slate-500'
              }`}
            >
              {voiceOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicOn ? 'Mute background music' : 'Play background music'}
              title={musicOn ? 'Music On' : 'Music Off'}
              className={`p-2.5 rounded-xl border-2 cursor-pointer transition-colors ${
                musicOn
                  ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                  : 'bg-slate-100 border-slate-300 text-slate-500'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>

            {/* Top-Right Star Counter */}
            <div
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-amber-400 border-2 border-amber-600 text-amber-950 font-extrabold shadow-sm transition-transform ${
                starBump ? 'scale-125' : 'scale-100'
              }`}
              aria-label={`Stars earned: ${stars}`}
            >
              <Star className="w-5 h-5 fill-white text-white shrink-0" />
              <span className="text-lg leading-none tabular-nums">{stars}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Star Celebration Banner */}
      {floatingStarMsg && (
        <div
          className="fixed top-20 right-5 z-40 bg-amber-400 text-amber-950 border-4 border-white px-5 py-3 rounded-2xl shadow-xl font-extrabold text-base sm:text-lg animate-star-pop pointer-events-none"
          role="status"
        >
          {floatingStarMsg}
        </div>
      )}

      {/* Main Play Stage */}
      <main className="flex-1 flex flex-col justify-center py-5 sm:py-8">
        {screen === 'HOME' && (
          <div className="w-full max-w-5xl mx-auto px-4">
            <div className="bg-white/95 rounded-3xl shadow-xl border-4 border-emerald-200 p-6 sm:p-10">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                {/* Pip Welcome Hero */}
                <div className="flex flex-col items-center bg-gradient-to-b from-sky-50 to-emerald-100 rounded-3xl p-6 border-2 border-emerald-200 w-full lg:w-80 shrink-0">
                  <div className="animate-float-slow">
                    <PipCharacter
                      mood="blooming"
                      className="w-52 h-52 sm:w-56 sm:h-56"
                      showSunEffect
                    />
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-emerald-900">
                    Hi! I am Pip!
                  </p>
                </div>

                {/* Title & Start Action */}
                <div className="flex-1 text-center lg:text-left">
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-900 leading-tight">
                    LITTLE PLANT HEROES:
                    <span className="block text-sky-700 mt-1">
                      WHAT DO PLANTS NEED TO GROW?
                    </span>
                  </h1>

                  <p className="mt-4 text-lg font-semibold text-slate-700 max-w-xl mx-auto lg:mx-0">
                    Come play with Pip in the sunny garden! Learn how water, sunlight, air, and soil help plants grow tall and healthy.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.unlock();
                        soundEngine.playCorrect();
                        soundEngine.speak("Let's play! What does a plant need to grow?");
                        setScreen('LEVEL_1');
                      }}
                      className="flex items-center gap-3 px-8 py-4 rounded-3xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-2xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-7 h-7 fill-white" />
                      <span>Start Adventure!</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        soundEngine.speak(
                          'Welcome to Little Plant Heroes! What do plants need to grow? Tap Start Adventure to play with Pip!',
                          true
                        )
                      }
                      className="flex items-center gap-2 px-5 py-4 rounded-3xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-950 font-extrabold text-lg cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
                    >
                      <Volume2 className="w-5 h-5" />
                      <span>Listen</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Quick Activity Jump Cards */}
              <div className="mt-8 pt-6 border-t-2 border-emerald-100">
                <h2 className="text-lg font-extrabold text-slate-800 mb-4 text-center sm:text-left">
                  Choose a Garden Activity:
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {LEVEL_CARDS.map((card) => (
                    <button
                      key={card.screen}
                      type="button"
                      onClick={() => goToScreen(card.screen)}
                      className={`flex flex-col items-center text-center p-4 rounded-3xl border-3 transition-all hover:-translate-y-1 active:scale-95 cursor-pointer shadow-sm ${card.bg}`}
                    >
                      <PictureArt kind={card.kind} className="w-16 h-16 mb-2" />
                      <span className="text-xs font-extrabold text-slate-600">
                        Level {card.num}
                      </span>
                      <span className="text-lg font-extrabold text-slate-900 mt-0.5">
                        {card.title}
                      </span>
                      <span className="text-xs font-semibold text-slate-600 mt-1">
                        {card.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {screen === 'LEVEL_1' && (
          <Level1Needs
            key={`l1-${restartSeed}`}
            onEarnStars={handleEarnStars}
            onComplete={() => goToScreen('LEVEL_2')}
          />
        )}

        {screen === 'LEVEL_2' && (
          <Level2GrowPip
            key={`l2-${restartSeed}`}
            onEarnStars={handleEarnStars}
            onComplete={() => goToScreen('LEVEL_3')}
          />
        )}

        {screen === 'LEVEL_3' && (
          <Level3Healthy
            key={`l3-${restartSeed}`}
            onEarnStars={handleEarnStars}
            onComplete={() => goToScreen('LEVEL_4')}
          />
        )}

        {screen === 'LEVEL_4' && (
          <Level4NeedsOrNot
            key={`l4-${restartSeed}`}
            onEarnStars={handleEarnStars}
            onComplete={() => goToScreen('REWARD')}
          />
        )}

        {screen === 'REWARD' && (
          <RewardScreen
            stars={stars}
            onPlayAgain={handleRestartGame}
            onGoHome={() => goToScreen('HOME')}
          />
        )}
      </main>
    </div>
  );
}
