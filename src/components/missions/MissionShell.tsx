import React from 'react';
import {ArrowLeft, CheckCircle2, Coins, RotateCcw, Sparkles, Trophy} from 'lucide-react';
import {IdexMood, MissionMeta} from '../../types/game';
import {IdexAssistant} from '../IdexAssistant';
import {soundEngine} from '../../utils/sound';

interface MissionShellProps {
  mission: MissionMeta;
  idexMood: IdexMood;
  idexMessage: string;
  idexHint?: string;
  completed: boolean;
  earnedScore: number;
  onBack: () => void;
  onFinishMission: (score: number) => void;
  onReplay: () => void;
  children: React.ReactNode;
}

export const MissionShell: React.FC<MissionShellProps> = ({
  mission,
  idexMood,
  idexMessage,
  idexHint,
  completed,
  earnedScore,
  onBack,
  onReplay,
  children,
}) => {
  const accentColor =
    mission.worldId === 'research' ? 'purple' : mission.worldId === 'technology' ? 'amber' : 'sky';

  const titleColor =
    mission.worldId === 'research'
      ? 'text-purple-300'
      : mission.worldId === 'technology'
        ? 'text-amber-300'
        : 'text-sky-300';

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al mundo</span>
        </button>

        <div className="text-xs text-slate-400 tabular-nums">
          <span>Recompensa base: +{mission.pointsReward} pts</span>
          <span aria-hidden="true"> · </span>
          <span className="text-amber-300">+{mission.coinsReward} monedas</span>
          <span aria-hidden="true"> · </span>
          <span>+{mission.xpReward} XP</span>
        </div>
      </div>

      <div>
        <p className={`text-xs font-semibold ${titleColor} mb-1`}>
          Misión {mission.order} · {mission.mechanicLabel}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{mission.title}</h1>
        <p className="text-sm text-slate-300 mt-1">{mission.subtitle}</p>
      </div>

      <IdexAssistant
        mood={idexMood}
        accentColor={accentColor}
        message={idexMessage}
        hintText={idexHint}
        factText={mission.idexFact}
      />

      {completed ? (
        <section className="rounded-2xl bg-[#131D31] border border-emerald-500/45 p-7 sm:p-10 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 mx-auto">
            <Trophy className="w-8 h-8 text-amber-400" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Misión completada con éxito</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              ¡Excelente trabajo, explorador!
            </h2>
            <p className="text-sm text-slate-300">
              Has sumado energía al cristal de este mundo y fortalecido tus conocimientos.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto border-t border-b border-slate-800 py-5 tabular-nums">
            <div>
              <p className="text-xs text-slate-400">Puntos</p>
              <p className="font-mono text-2xl font-bold text-white">+{earnedScore}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Monedas</p>
              <p className="font-mono text-2xl font-bold text-amber-300 inline-flex items-center gap-1">
                <Coins className="w-4 h-4" />
                <span>+{mission.coinsReward}</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Experiencia</p>
              <p className="font-mono text-2xl font-bold text-sky-300 inline-flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                <span>+{mission.xpReward}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onReplay();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Jugar otra vez</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBack();
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Continuar expedición</span>
            </button>
          </div>
        </section>
      ) : (
        <div>{children}</div>
      )}
    </div>
  );
};
