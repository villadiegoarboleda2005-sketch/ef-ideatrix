import React from 'react';
import {ArrowLeft, ArrowRight, CheckCircle2, Coins, Trophy} from 'lucide-react';
import {MISSIONS, WORLDS} from '../data/worldsData';
import {PlayerProfile, WorldId} from '../types/game';
import {CrystalGraphic, GameImage} from './SharedUI';
import {IdexAssistant} from './IdexAssistant';
import {soundEngine} from '../utils/sound';

interface WorldDetailScreenProps {
  worldId: WorldId;
  player: PlayerProfile;
  onBackToMap: () => void;
  onSelectMission: (missionId: string) => void;
}

export const WorldDetailScreen: React.FC<WorldDetailScreenProps> = ({
  worldId,
  player,
  onBackToMap,
  onSelectMission,
}) => {
  const world = WORLDS.find((w) => w.id === worldId)!;
  const missions = MISSIONS.filter((m) => m.worldId === worldId).sort((a, b) => a.order - b.order);
  const completedInWorld = missions.filter((m) => player.completedMissions.includes(m.id)).length;
  const crystalUnlocked = player.crystals.includes(world.crystalId);

  const accentTone = worldId === 'research' ? 'purple' : worldId === 'technology' ? 'amber' : 'sky';

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 space-y-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al mapa</span>
        </button>

        <span className="text-xs font-medium text-slate-400 tabular-nums">
          Avance del mundo: {completedInWorld} de {missions.length} misiones
        </span>
      </div>

      {/* World Hero Banner */}
      <section className="relative rounded-2xl overflow-hidden border border-slate-800">
        <div className="h-56 sm:h-64 w-full bg-slate-950">
          <GameImage
            src={world.image}
            alt={world.title}
            className="w-full h-full object-cover"
            fallbackTitle={world.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/65 to-transparent" />
        </div>

        <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className={`text-xs font-semibold ${world.accentTextClass} mb-1`}>
              Mundo {world.order} · Recompensa: {world.crystalName}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-white">{world.title}</h1>
            <p className="text-sm text-slate-200 mt-2">{world.objective}</p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/85 border border-slate-700/80 rounded-xl px-4 py-3 shrink-0">
            <CrystalGraphic crystal={world.crystalId} active={crystalUnlocked} size="sm" />
            <div>
              <p className="text-xs text-slate-400">Estado del cristal</p>
              <p className="text-sm font-semibold text-white">
                {crystalUnlocked ? 'Energía restaurada' : 'Esperando energía'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <IdexAssistant
        mood={crystalUnlocked ? 'celebrating' : 'happy'}
        accentColor={accentTone}
        message={
          crystalUnlocked
            ? `¡Lo lograste! El ${world.crystalName} brilla nuevamente gracias a tus misiones. Puedes repetir cualquier reto para perfeccionar tu puntaje.`
            : world.guardianGreeting
        }
      />

      {crystalUnlocked && (
        <section className="rounded-2xl bg-[#131D31] border border-emerald-500/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Trophy className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Has obtenido el {world.crystalName}
              </h2>
              <p className="text-sm text-slate-300">
                Regresa al mapa de mundos para continuar tu aventura hacia el siguiente desafío.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBackToMap();
            }}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ir al mapa principal
          </button>
        </section>
      )}

      {/* Missions Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white">Misiones disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {missions.map((mission) => {
            const done = player.completedMissions.includes(mission.id);
            const bestScore = player.missionScores[mission.id];

            return (
              <article
                key={mission.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 ${
                  done ? 'bg-[#132234] border-emerald-500/35' : 'bg-[#131D31] border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className={`font-semibold ${world.accentTextClass}`}>
                      Misión {mission.order} · {mission.mechanicLabel}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Completada</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">{mission.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{mission.subtitle}</p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-xs text-slate-400 tabular-nums">
                    <span>+{mission.pointsReward} pts</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <Coins className="w-3.5 h-3.5" />
                      <span>+{mission.coinsReward}</span>
                    </span>
                    {typeof bestScore === 'number' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-300">Mejor: {bestScore}</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectMission(mission.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      done
                        ? 'bg-slate-800 text-slate-100 hover:bg-slate-700'
                        : 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                    }`}
                  >
                    <span>{done ? 'Repetir' : 'Iniciar misión'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
