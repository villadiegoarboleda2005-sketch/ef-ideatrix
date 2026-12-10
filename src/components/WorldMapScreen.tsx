import React from 'react';
import {
  ArrowRight,
  Coins,
  Lightbulb,
  Lock,
  Music,
  Newspaper,
  Swords,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {PlayerProfile, ScreenId, WorldId} from '../types/game';
import {MISSIONS, WORLDS, calculateLevelFromXp} from '../data/worldsData';
import {CrystalGraphic, ExplorerPortrait, GameImage} from './SharedUI';
import {IdexAssistant} from './IdexAssistant';
import {soundEngine} from '../utils/sound';

interface WorldMapScreenProps {
  player: PlayerProfile;
  teacherFreeMode: boolean;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  onToggleFreeMode: () => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onOpenWorld: (worldId: WorldId) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const WorldMapScreen: React.FC<WorldMapScreenProps> = ({
  player,
  teacherFreeMode,
  sfxEnabled,
  musicEnabled,
  onToggleFreeMode,
  onToggleSfx,
  onToggleMusic,
  onOpenWorld,
  onNavigate,
}) => {
  const {level, currentXpInLevel, nextLevelXp} = calculateLevelFromXp(player.xp);
  const xpPct = Math.round((currentXpInLevel / nextLevelXp) * 100);

  const isWorldUnlocked = (worldOrder: number) => {
    if (teacherFreeMode || worldOrder === 1) return true;
    if (worldOrder === 2) return player.crystals.includes('blue');
    if (worldOrder === 3) return player.crystals.includes('purple');
    return false;
  };

  const allCrystalsRestored = player.crystals.length === 3;

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 space-y-8">
      {/* Workspace Explorer HUD & Audio / Teacher Controls */}
      <section className="bg-[#131D31] border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <ExplorerPortrait avatar={player.avatar} size="md" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{player.mode === 'team' ? 'Equipo SENA' : 'Aprendiz explorador'}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{player.center}</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white truncate">{player.name}</h1>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-xs font-mono font-bold text-sky-300 tabular-nums">Nivel {level}</span>
              <div className="w-32 h-2 rounded-full bg-slate-800 overflow-hidden" aria-label="Experiencia de nivel">
                <div className="h-full bg-sky-400 transition-all duration-300" style={{width: `${xpPct}%`}} />
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                {currentXpInLevel}/{nextLevelXp} XP
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-5 border-r border-slate-800 pr-5">
            <div>
              <p className="text-xs text-slate-400">Puntos</p>
              <p className="font-mono text-lg font-bold text-white tabular-nums">{player.points}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Monedas</p>
              <p className="font-mono text-lg font-bold text-amber-300 tabular-nums inline-flex items-center gap-1">
                <Coins className="w-4 h-4" />
                <span>{player.coins}</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Cristales</p>
              <p className="font-mono text-lg font-bold text-purple-300 tabular-nums">{player.crystals.length}/3</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSfx}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sfxEnabled
                  ? 'bg-slate-800 border-slate-700 text-slate-100'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              {sfxEnabled ? <Volume2 className="w-3.5 h-3.5 text-sky-400" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{sfxEnabled ? 'Sonido activo' : 'Sin sonido'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                musicEnabled
                  ? 'bg-slate-800 border-sky-500/40 text-sky-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>{musicEnabled ? 'Música activa' : 'Música'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleFreeMode();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                teacherFreeMode
                  ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
              title="Permite a instructores o aprendices entrar a cualquier mundo sin esperar al anterior"
            >
              {teacherFreeMode ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{teacherFreeMode ? 'Modo libre activo' : 'Desbloquear mundos'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* IDEX Contextual Welcome */}
      <IdexAssistant
        mood={allCrystalsRestored ? 'celebrating' : 'happy'}
        accentColor="sky"
        message={
          allCrystalsRestored
            ? '¡Has restaurado los tres cristales de IDEATRIX! Puedes repetir misiones para mejorar tu puntaje, explorar Noticias del Futuro o retar a otro equipo en la Batalla del Conocimiento.'
            : `Hola, ${player.name}. Selecciona un mundo en el mapa para iniciar sus misiones y recuperar la energía de sus cristales.`
        }
        factText="Si estás en una clase del SENA y quieres probar cualquier mundo de inmediato, activa «Desbloquear mundos» en la barra superior."
      />

      {/* Interactive World Map */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Mapa de los Tres Mundos del Conocimiento
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Avanza en orden para reactivar cada cristal o explora libremente según las indicaciones de tu instructor.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <CrystalGraphic crystal="blue" active={player.crystals.includes('blue')} size="sm" />
            <CrystalGraphic crystal="purple" active={player.crystals.includes('purple')} size="sm" />
            <CrystalGraphic crystal="yellow" active={player.crystals.includes('yellow')} size="sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {WORLDS.map((world) => {
            const worldMissions = MISSIONS.filter((m) => m.worldId === world.id);
            const completedCount = worldMissions.filter((m) => player.completedMissions.includes(m.id)).length;
            const unlocked = isWorldUnlocked(world.order);
            const crystalRestored = player.crystals.includes(world.crystalId);
            const pct = Math.round((completedCount / worldMissions.length) * 100);

            return (
              <article
                key={world.id}
                className={`rounded-2xl overflow-hidden border transition-transform duration-200 flex flex-col justify-between ${
                  unlocked
                    ? `bg-[#131D31] ${world.accentBorderClass} hover:-translate-y-0.5`
                    : 'bg-[#0F172A] border-slate-800/80 opacity-85'
                }`}
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    <GameImage
                      src={world.image}
                      alt={world.title}
                      className={`w-full h-full object-cover ${!unlocked ? 'grayscale opacity-50' : ''}`}
                      fallbackTitle={world.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131D31] via-[#131D31]/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                      <span className={`text-xs font-semibold ${world.accentTextClass}`}>
                        Mundo {world.order} · {world.crystalName}
                      </span>
                      <CrystalGraphic crystal={world.crystalId} active={crystalRestored} size="sm" />
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{world.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{world.subtitle}</p>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">{world.objective}</p>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                        <span>
                          Misiones completadas: {completedCount} de {worldMissions.length}
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${world.accentBgClass}`}
                          style={{width: `${pct}%`}}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onOpenWorld(world.id);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{crystalRestored ? 'Explorar de nuevo' : 'Entrar al mundo'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs font-medium">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>Completa el Mundo {world.order - 1} para desbloquear</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complementary Modules Row */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white">Zonas complementarias de entrenamiento</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('news');
            }}
            className="text-left p-6 rounded-2xl bg-[#131D31] border border-slate-800 hover:border-sky-500/40 transition-colors cursor-pointer space-y-2"
          >
            <Newspaper className="w-6 h-6 text-sky-400" />
            <h3 className="font-display text-lg font-bold text-white">Noticias del Futuro</h3>
            <p className="text-sm text-slate-300">
              Analiza noticias científicas verificadas y escenarios ficticios resolviendo tres retos críticos.
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('imagination');
            }}
            className="text-left p-6 rounded-2xl bg-[#131D31] border border-slate-800 hover:border-amber-500/40 transition-colors cursor-pointer space-y-2"
          >
            <Lightbulb className="w-6 h-6 text-amber-400" />
            <h3 className="font-display text-lg font-bold text-white">Laboratorio de la Imaginación</h3>
            <p className="text-sm text-slate-300">
              Desafíos creativos contrarreloj inspirados en «Generando Ideas» para inventar soluciones nuevas.
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('battle');
            }}
            className="text-left p-6 rounded-2xl bg-[#131D31] border border-slate-800 hover:border-purple-500/40 transition-colors cursor-pointer space-y-2"
          >
            <Swords className="w-6 h-6 text-purple-400" />
            <h3 className="font-display text-lg font-bold text-white">Batalla del Conocimiento</h3>
            <p className="text-sm text-slate-300">
              Compite en dos equipos en clase o resuelve retos colaborativos por roles con tu ficha SENA.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};
