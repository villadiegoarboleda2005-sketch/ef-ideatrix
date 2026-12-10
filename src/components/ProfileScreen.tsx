import React, {useState} from 'react';
import {ArrowRight, Trash2, UserPlus, Users} from 'lucide-react';
import {AvatarStyle, PlayMode, PlayerProfile} from '../types/game';
import {ExplorerPortrait} from './SharedUI';
import {soundEngine} from '../utils/sound';

interface ProfileScreenProps {
  players: PlayerProfile[];
  activePlayerId: string | null;
  onSelectPlayer: (id: string) => void;
  onCreatePlayer: (data: {
    name: string;
    center: string;
    mode: PlayMode;
    teamName?: string;
    avatar: AvatarStyle;
  }) => void;
  onDeletePlayer: (id: string) => void;
}

const AVATAR_OPTIONS: {id: AvatarStyle; label: string; specialty: string}[] = [
  {id: 'explorer', label: 'Explorador General', specialty: 'Equilibrio multidisciplinario'},
  {id: 'scientist', label: 'Científico Orbital', specialty: 'Observación y experimentación'},
  {id: 'researcher', label: 'Investigador de Campo', specialty: 'Análisis y evidencia'},
  {id: 'technologist', label: 'Arquitecto Tecnológico', specialty: 'Diseño sostenible'},
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  players,
  activePlayerId,
  onSelectPlayer,
  onCreatePlayer,
  onDeletePlayer,
}) => {
  const [name, setName] = useState('');
  const [center, setCenter] = useState('Centro de Formación SENA');
  const [mode, setMode] = useState<PlayMode>('individual');
  const [teamName, setTeamName] = useState('');
  const [avatar, setAvatar] = useState<AvatarStyle>('explorer');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setError('Escribe tu nombre o el nombre del equipo (mínimo 2 caracteres).');
      soundEngine.playWrong();
      return;
    }
    setError('');
    soundEngine.playMissionComplete();
    onCreatePlayer({
      name: cleanName,
      center: center.trim() || 'Centro de Formación SENA',
      mode,
      teamName: mode === 'team' ? teamName.trim() || cleanName : undefined,
      avatar,
    });
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      <div>
        <p className="text-xs font-medium text-sky-300 mb-1">Registro de expedición · Modo individual o en equipo</p>
        <h1 className="font-display text-3xl font-bold text-white">Prepara tu personaje explorador</h1>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl">
          Crea tu ficha de aprendiz o equipo para guardar puntos, cristales, insignias y medallas durante la clase.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form: New explorer */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <UserPlus className="w-5 h-5 text-sky-400" />
            <span>Nuevo perfil de explorador</span>
          </div>

          {/* Segmented mode selector */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">Modalidad de participación</label>
            <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800 gap-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMode('individual');
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'individual' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                Aprendiz individual
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMode('team');
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'team' ? 'bg-purple-500 text-white font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                Equipo colaborativo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="explorer-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                {mode === 'team' ? 'Nombre del equipo o vocero' : 'Nombre del aprendiz'}
              </label>
              <input
                id="explorer-name"
                type="text"
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={mode === 'team' ? 'Ej. Escuadrón Átomo' : 'Ej. Laura Gómez'}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label htmlFor="explorer-center" className="block text-xs font-medium text-slate-300 mb-1.5">
                Centro de formación o ficha
              </label>
              <input
                id="explorer-center"
                type="text"
                maxLength={60}
                value={center}
                onChange={(e) => setCenter(e.target.value)}
                placeholder="Ej. Ficha 290412 · SENA"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>

          {mode === 'team' && (
            <div>
              <label htmlFor="team-members" className="block text-xs font-medium text-slate-300 mb-1.5">
                Integrantes del grupo (opcional)
              </label>
              <input
                id="team-members"
                type="text"
                maxLength={80}
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Ej. Ana, Carlos, Sofía y Andrés"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>
          )}

          <div>
            <span className="block text-xs font-medium text-slate-300 mb-2">Especialidad inicial del personaje</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = avatar === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setAvatar(opt.id);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-800/90 border-sky-400 text-white'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <ExplorerPortrait avatar={opt.id} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{opt.label}</p>
                      <p className="text-xs text-slate-400 truncate">{opt.specialty}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Entrar al mapa de mundos</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Saved Profiles List */}
        <div className="lg:col-span-5 bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-base font-semibold text-white mb-2">
              <Users className="w-5 h-5 text-amber-400" />
              <span>Partidas guardadas en este equipo</span>
            </div>
            <p className="text-xs text-slate-400 mb-5">
              Varios aprendices o grupos pueden jugar en el mismo dispositivo y comparar resultados.
            </p>

            {players.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-sm text-slate-400">
                Aún no hay perfiles creados. Registra tu primer explorador a la izquierda para comenzar.
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {players.map((p) => {
                  const isCurrent = p.id === activePlayerId;
                  return (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors ${
                        isCurrent ? 'bg-slate-800/80 border-sky-400/70' : 'bg-slate-900/60 border-slate-800'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onSelectPlayer(p.id);
                        }}
                        className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <ExplorerPortrait avatar={p.avatar} size="sm" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{p.name}</p>
                          <p className="text-xs text-slate-400 truncate tabular-nums">
                            Nivel {p.level} · {p.points} pts · {p.crystals.length}/3 cristales
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        aria-label={`Eliminar perfil ${p.name}`}
                        onClick={() => {
                          soundEngine.playClick();
                          onDeletePlayer(p.id);
                        }}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
