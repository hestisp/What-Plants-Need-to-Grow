import React, { useEffect, useState } from 'react';
import { Star, RotateCcw, Home, Volume2, Award } from 'lucide-react';
import { GoldenTrophyArt, PipCharacter } from './GardenArt';
import { soundEngine } from '../utils/audio';

interface RewardScreenProps {
  stars: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const RewardScreen: React.FC<RewardScreenProps> = ({
  stars,
  onPlayAgain,
  onGoHome,
}) => {
  const [studentName, setStudentName] = useState('Little Plant Hero');

  useEffect(() => {
    soundEngine.playFanfare();
    soundEngine.speak(
      `Congratulations, Little Plant Hero! You earned ${stars} stars! You are a Little Plant Scientist!`
    );
  }, [stars]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-12">
      <div className="bg-white/95 rounded-3xl shadow-xl border-4 border-amber-300 p-6 sm:p-10 text-center relative overflow-hidden">
        {/* Decorative Colorful Stars Row */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 mb-4" aria-hidden="true">
          <Star className="w-9 h-9 text-amber-400 fill-amber-400 animate-float-slow" />
          <Star
            className="w-11 h-11 text-pink-400 fill-pink-400 animate-float-slow"
            style={{ animationDelay: '0.4s' }}
          />
          <Star
            className="w-12 h-12 text-amber-400 fill-amber-400 animate-float-slow"
            style={{ animationDelay: '0.8s' }}
          />
          <Star
            className="w-11 h-11 text-sky-400 fill-sky-400 animate-float-slow"
            style={{ animationDelay: '1.2s' }}
          />
          <Star
            className="w-9 h-9 text-emerald-400 fill-emerald-400 animate-float-slow"
            style={{ animationDelay: '1.6s' }}
          />
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-800 tracking-tight">
          CONGRATULATIONS, LITTLE PLANT HERO!
        </h1>
        <p className="mt-2 text-lg sm:text-xl font-bold text-slate-700">
          You learned all about what plants need to grow healthy and strong!
        </p>

        {/* Golden Trophy + Blooming Pip Garden + Total Stars */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-gradient-to-b from-sky-50 to-emerald-100 rounded-3xl p-6 border-2 border-emerald-200">
          <div className="flex flex-col items-center">
            <GoldenTrophyArt className="w-32 h-32 animate-float-slow" />
            <span className="mt-2 text-base font-extrabold text-amber-800">
              Golden Plant Trophy
            </span>
          </div>

          <div className="flex flex-col items-center">
            <PipCharacter
              mood="blooming"
              className="w-48 h-48"
              showSunEffect
              showAirEffect
            />
            <span className="text-base font-extrabold text-emerald-900">
              Pip’s Blooming Garden
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 border-4 border-amber-300 shadow-md flex flex-col items-center">
            <span className="text-sm font-bold text-slate-600">Total Stars Earned</span>
            <div className="mt-2 flex items-center gap-2">
              <Star className="w-10 h-10 text-amber-400 fill-amber-400" />
              <span className="text-5xl font-extrabold text-amber-600 tabular-nums">{stars}</span>
            </div>
            <p className="mt-2 text-sm font-bold text-emerald-700">
              Water · Sunlight · Air · Soil
            </p>
          </div>
        </div>

        {/* Special Certificate */}
        <div className="mt-8 bg-gradient-to-br from-amber-50 via-yellow-50 to-emerald-50 rounded-3xl border-8 border-double border-amber-400 p-6 sm:p-8 shadow-md max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-amber-700 mb-2">
            <Award className="w-7 h-7" />
            <span className="text-sm font-extrabold tracking-wide uppercase">
              Official Science Award
            </span>
            <Award className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-emerald-900">
            I AM A LITTLE PLANT SCIENTIST!
          </h2>

          <p className="mt-3 text-base font-semibold text-slate-600">
            This happy certificate is proudly awarded to:
          </p>

          <div className="mt-3 max-w-sm mx-auto">
            <label htmlFor="student-name" className="sr-only">
              Type your name for the certificate
            </label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              maxLength={28}
              className="w-full text-center text-2xl sm:text-3xl font-extrabold text-amber-800 bg-white/80 border-b-4 border-amber-400 rounded-xl px-4 py-2 focus:outline-none focus:border-emerald-500"
              aria-label="Child name on certificate"
            />
          </div>

          <p className="mt-4 text-base font-bold text-slate-700">
            For helping Pip grow with <span className="text-sky-700">Water</span>,{' '}
            <span className="text-amber-700">Sunlight</span>,{' '}
            <span className="text-cyan-700">Air</span>, and{' '}
            <span className="text-amber-900">Soil</span> — earning{' '}
            <span className="text-amber-700 font-extrabold tabular-nums">{stars} Stars</span>!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              soundEngine.speak(
                `Congratulations, ${studentName}! You are a Little Plant Scientist with ${stars} stars!`,
                true
              )
            }
            className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-950 font-extrabold text-lg cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            <Volume2 className="w-5 h-5" />
            <span>Read Award</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onGoHome();
            }}
            className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-lg shadow-md cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onPlayAgain();
            }}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xl shadow-lg cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            <RotateCcw className="w-6 h-6" />
            <span>Play Again!</span>
          </button>
        </div>
      </div>
    </div>
  );
};
