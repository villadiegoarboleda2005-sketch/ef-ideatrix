import React, {useState} from 'react';
import {Award, CheckCircle2, Clock, Coins, Medal, Trophy} from 'lucide-react';
import {BADGES, MISSIONS, SAMPLE_LEADERBOARD, WORLDS, calculateLevelFromXp} from '../data/worldsData';
import {LeaderboardEntry, PlayerProfile} from '../types/game';
import {CrystalGraphic, ExplorerPortrait} from './SharedUI';

interface ProgressScreenProps {
  player: PlayerProfile;
  allPlayers: PlayerProfile[];
  battleTeams: LeaderboardEntry[];
  onGoToMission: (worldId: 'science' | 'research' | 'technology', missionId: string) => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  player,
  allPlayers,
  battleTeams,
  onGoToMission,
}) => {
  const [boardFilter, setBoardFilter] = useState<'all' | 'individual' | 'team'>('all');

  const totalMissions = MISSIONS.length;
  const completedCount = player.completedMissions.length;
  const overallPct = Math.round((completedCount / totalMissions) * 100);
  const {level, currentXpInLevel, nextLevelXp} = calculateLevelFromXp(player.xp);

  const playerEntries: LeaderboardEntry[] = allPlayers.map((p) => ({
    id: p.id,
    name: p.name,
    type: p.mode,
    center: p.center,
    points: p.points,
    crystals: p.crystals.length,
    level: p.level,
    isCurrentUser: p.id === player.id,
  }));

  const combinedLeaderboard = [...playerEntries, ...battleTeams, ...SAMPLE_LEADERBOARD]
    .filter((entry) => (boardFilter === 'all' ? true : entry.type === boardFilter))
    .sort((a, b) => b.points - a.points || b.crystals - a.crystals);

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 space-y-8">
      {/* Header Summary */}
      <section className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <ExplorerPortrait avatar={player.avatar} size="lg" />
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-sky-300">
              {player.mode === 'team' ? 'Equipo SENA' : 'Explorador individual'} · {player.center}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{player.name}</h1>
            <p className="text-xs text-slate-400 tabular-nums">
              Nivel {level} · {currentXpInLevel}/{nextLevelXp} XP para el siguiente nivel · Avance global {overallPct}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-t lg:border-t-0 lg:border-l border-slate-800 pt-5 lg:pt-0 lg:pl-8 tabular-nums">
          <div>
            <p className="text-xs text-slate-400">Puntos totales</p>
            <p className="font-mono text-2xl font-bold text-white">{player.points}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Monedas</p>
            <p className="font-mono text-2xl font-bold text-amber-300 inline-flex items-center gap-1">
              <Coins className="w-4 h-4" />
              <span>{player.coins}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Misiones</p>
            <p className="font-mono text-2xl font-bold text-emerald-300">
              {completedCount}/{totalMissions}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Cristales</p>
            <p className="font-mono text-2xl font-bold text-purple-300">{player.crystals.length}/3</p>
          </div>
        </div>
      </section>

      {/* Crystals & Progress bar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#131D31] border border-slate-800 rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-xl font-bold text-white">Cristales del Conocimiento</h2>
          <div className="grid grid-cols-3 gap-4 py-2">
            {WORLDS.map((w) => {
              const obtained = player.crystals.includes(w.crystalId);
              return (
                <div
                  key={w.id}
                  className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col items-center text-center gap-2"
                >
                  <CrystalGraphic crystal={w.crystalId} active={obtained} size="md" />
                  <p className="text-xs font-semibold text-white">{w.crystalName}</p>
                  <p className={`text-xs ${obtained ? 'text-emerald-300' : 'text-slate-500'}`}>
                    {obtained ? 'Obtenido' : 'Pendiente'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            <div className="flex justify-between text-xs text-slate-300 tabular-nums">
              <span>Progreso total de aventura</span>
              <span className="font-mono font-bold">{overallPct}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-sky-400 transition-all duration-300" style={{width: `${overallPct}%`}} />
            </div>
          </div>
        </div>

        {/* Badges, Medals & Recognitions */}
        <div className="lg:col-span-7 bg-[#131D31] border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Insignias, medallas y reconocimientos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {BADGES.map((badge) => {
              const unlocked =
                player.badges.includes(badge.id) || player.medals.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border flex items-start gap-3 ${
                    unlocked
                      ? 'bg-slate-900 border-amber-400/45'
                      : 'bg-slate-900/40 border-slate-800/80 opacity-60'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-slate-800 shrink-0">
                    {badge.kind === 'medal' ? (
                      <Medal className={`w-5 h-5 ${unlocked ? 'text-amber-400' : 'text-slate-500'}`} />
                    ) : badge.kind === 'recognition' ? (
                      <Trophy className={`w-5 h-5 ${unlocked ? 'text-purple-400' : 'text-slate-500'}`} />
                    ) : (
                      <Award className={`w-5 h-5 ${unlocked ? 'text-sky-400' : 'text-slate-500'}`} />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{badge.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{badge.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Completed vs Pending Missions */}
      <section className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">Registro de misiones por mundo</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORLDS.map((w) => {
            const worldMissions = MISSIONS.filter((m) => m.worldId === w.id);
            return (
              <div key={w.id} className="space-y-2.5">
                <h3 className={`text-sm font-bold ${w.accentTextClass}`}>{w.title}</h3>
                {worldMissions.map((m) => {
                  const done = player.completedMissions.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onGoToMission(w.id, m.id)}
                      className="w-full text-left p-3 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-slate-600 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm text-slate-200 truncate">
                        {m.order}. {m.title}
                      </span>
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      {/* Leaderboard */}
      <section className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Tabla de clasificación</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Compara tus resultados con otros aprendices, equipos de batalla y referentes SENA.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 gap-1">
            {[
              {id: 'all' as const, label: 'Todos'},
              {id: 'individual' as const, label: 'Individuales'},
              {id: 'team' as const, label: 'Equipos'},
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setBoardFilter(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  boardFilter === t.id ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs text-slate-400">
                <th className="py-3 pr-4 font-medium">Puesto</th>
                <th className="py-3 pr-4 font-medium">Explorador / Equipo</th>
                <th className="py-3 pr-4 font-medium">Modalidad</th>
                <th className="py-3 pr-4 font-medium">Nivel</th>
                <th className="py-3 pr-4 font-medium">Cristales</th>
                <th className="py-3 text-right font-medium">Puntos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm tabular-nums">
              {combinedLeaderboard.map((entry, idx) => (
                <tr
                  key={entry.id}
                  className={entry.isCurrentUser ? 'bg-sky-500/10 text-white font-semibold' : 'text-slate-200'}
                >
                  <td className="py-3 pr-4 font-mono text-xs text-slate-400">#{idx + 1}</td>
                  <td className="py-3 pr-4">
                    <p className="text-white">
                      {entry.name} {entry.isCurrentUser ? '(Tú)' : ''}
                    </p>
                    <p className="text-xs text-slate-400">{entry.center}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-300">
                    {entry.type === 'team' ? 'Equipo' : 'Individual'}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs">Nv. {entry.level}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-purple-300">{entry.crystals}/3</td>
                  <td className="py-3 text-right font-mono font-bold text-amber-300">{entry.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
