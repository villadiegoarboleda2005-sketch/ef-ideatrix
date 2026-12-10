import React, {useState} from 'react';
import {Lightbulb, Sparkles} from 'lucide-react';
import {IdexMood} from '../types/game';
import {GAME_IMAGES} from '../data/assets';
import {GameImage} from './SharedUI';
import {soundEngine} from '../utils/sound';

interface IdexAssistantProps {
  mood?: IdexMood;
  message: string;
  hintText?: string;
  factText?: string;
  accentColor?: 'sky' | 'purple' | 'amber';
}

const MOOD_LABELS: Record<IdexMood, string> = {
  happy: 'Listo para explorar',
  explaining: 'Explicando concepto',
  thinking: 'Analizando pistas',
  celebrating: 'Misión lograda',
  hint: 'Pista disponible',
};

export const IdexAssistant: React.FC<IdexAssistantProps> = ({
  mood = 'happy',
  message,
  hintText,
  factText,
  accentColor = 'sky',
}) => {
  const [showHint, setShowHint] = useState(false);
  const [showFact, setShowFact] = useState(false);

  const borderClass =
    accentColor === 'purple'
      ? 'border-purple-500/35'
      : accentColor === 'amber'
        ? 'border-amber-500/35'
        : 'border-sky-500/35';

  const labelColor =
    accentColor === 'purple'
      ? 'text-purple-300'
      : accentColor === 'amber'
        ? 'text-amber-300'
        : 'text-sky-300';

  return (
    <aside className={`rounded-xl bg-[#141E30] border ${borderClass} p-4 sm:p-5`}>
      <div className="flex items-start gap-4">
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-slate-700 shrink-0 animate-float-slow">
          <GameImage
            src={GAME_IMAGES.idexBot}
            alt="IDEX, asistente virtual de IDEATRIX"
            className="w-full h-full object-cover"
            fallbackTitle="IDEX"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-1.5">
            <span className={`font-semibold ${labelColor}`}>IDEX · Asistente</span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">{MOOD_LABELS[mood]}</span>
          </div>

          <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{message}</p>

          {(hintText || factText) && (
            <div className="flex flex-wrap items-center gap-3 mt-3">
              {hintText && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowHint((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 text-amber-300 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Ocultar pista' : 'Pedir pista a IDEX'}</span>
                </button>
              )}

              {factText && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowFact((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 text-sky-300 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{showFact ? 'Ocultar dato curioso' : 'Dato curioso'}</span>
                </button>
              )}
            </div>
          )}

          {showHint && hintText && (
            <div className="mt-3 p-3 rounded-lg bg-slate-900/90 border border-amber-500/30 text-xs sm:text-sm text-amber-100">
              {hintText}
            </div>
          )}

          {showFact && factText && (
            <div className="mt-3 p-3 rounded-lg bg-slate-900/90 border border-sky-500/30 text-xs sm:text-sm text-sky-100">
              {factText}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
