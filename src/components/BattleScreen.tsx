import React, {useEffect, useMemo, useState} from 'react';
import {CheckCircle2, RotateCcw, Swords, Trophy, Users} from 'lucide-react';
import {BATTLE_QUESTIONS, COLLABORATIVE_CASES} from '../data/modulesData';
import {LeaderboardEntry, PlayerProfile} from '../types/game';
import {IdexAssistant} from './IdexAssistant';
import {soundEngine} from '../utils/sound';

interface BattleScreenProps {
  player: PlayerProfile;
  onRecordBattleResult: (winnerEntry: LeaderboardEntry, playerParticipated: boolean) => void;
  onCompleteCollaborative: () => void;
}

export const BattleScreen: React.FC<BattleScreenProps> = ({
  player,
  onRecordBattleResult,
  onCompleteCollaborative,
}) => {
  const [tab, setTab] = useState<'battle' | 'collaborative'>('battle');

  // Battle setup & state
  const [phase, setPhase] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [teamAName, setTeamAName] = useState('Equipo Cristal Azul');
  const [teamBName, setTeamBName] = useState('Equipo Cristal Morado');
  const [areaFilter, setAreaFilter] = useState<'Mixto' | 'Ciencia' | 'Investigación' | 'Tecnología'>('Mixto');
  const [roundCount, setRoundCount] = useState<6 | 8 | 10>(6);

  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(20);

  // Collaborative case state
  const [caseIndex, setCaseIndex] = useState(0);
  const [teamGroupName, setTeamGroupName] = useState(
    player.mode === 'team' ? player.name : 'Equipo SENA Colaborativo'
  );
  const [teamProposal, setTeamProposal] = useState('');
  const [collabSaved, setCollabSaved] = useState(false);

  const matchQuestions = useMemo(() => {
    const pool =
      areaFilter === 'Mixto'
        ? BATTLE_QUESTIONS
        : BATTLE_QUESTIONS.filter((q) => q.area === areaFilter);
    // Ensure enough questions by cycling safely if filtered pool is smaller
    const result = [];
    for (let i = 0; i < roundCount; i++) {
      result.push(pool[i % pool.length]);
    }
    return result;
  }, [areaFilter, roundCount]);

  useEffect(() => {
    if (phase !== 'playing' || pickedOpt !== null) return;
    if (secondsLeft <= 0) {
      soundEngine.playWrong();
      setPickedOpt(-1); // Timeout sentinel
      return;
    }
    const t = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(t);
  }, [phase, pickedOpt, secondsLeft]);

  const startBattle = () => {
    soundEngine.playMissionComplete();
    setScoreA(0);
    setScoreB(0);
    setQIndex(0);
    setActiveTeam('A');
    setPickedOpt(null);
    setSecondsLeft(20);
    setPhase('playing');
  };

  const currentQ = matchQuestions[qIndex];

  const handleAnswer = (idx: number) => {
    if (pickedOpt !== null) return;
    setPickedOpt(idx);
    const isCorrect = idx === currentQ.correctIndex;
    const speedBonus = secondsLeft >= 12 ? 30 : 0;
    const pts = isCorrect ? 100 + speedBonus : 0;

    if (isCorrect) {
      soundEngine.playCorrect();
      if (activeTeam === 'A') setScoreA((s) => s + pts);
      else setScoreB((s) => s + pts);
    } else {
      soundEngine.playWrong();
    }
  };

  const handleNextQuestion = () => {
    soundEngine.playClick();
    if (qIndex >= matchQuestions.length - 1) {
      setPhase('finished');
      soundEngine.playCrystalUnlock();
      const winnerName =
        scoreA > scoreB ? teamAName : scoreB > scoreA ? teamBName : `${teamAName} & ${teamBName}`;
      const bestScore = Math.max(scoreA, scoreB);
      onRecordBattleResult(
        {
          id: `battle-${Date.now()}`,
          name: winnerName,
          type: 'team',
          center: player.center,
          points: bestScore,
          crystals: player.crystals.length,
          level: player.level,
        },
        true
      );
    } else {
      setQIndex((i) => i + 1);
      setActiveTeam((t) => (t === 'A' ? 'B' : 'A'));
      setPickedOpt(null);
      setSecondsLeft(20);
    }
  };

  const activeCase = COLLABORATIVE_CASES[caseIndex];

  const handleSaveCollab = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamProposal.trim().length < 20) {
      soundEngine.playWrong();
      return;
    }
    soundEngine.playMissionComplete();
    setCollabSaved(true);
    onCompleteCollaborative();
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-purple-300 mb-1">
            Modalidad multijugador en aula · Trabajo colaborativo SENA
          </p>
          <h1 className="font-display text-3xl font-bold text-white">Arena Colaborativa IDEATRIX</h1>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 gap-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setTab('battle');
            }}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'battle' ? 'bg-purple-500 text-white font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Batalla del Conocimiento
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setTab('collaborative');
            }}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'collaborative' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Desafío grupal por roles
          </button>
        </div>
      </div>

      {tab === 'battle' ? (
        <div className="space-y-6">
          {phase === 'setup' && (
            <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <Swords className="w-6 h-6 text-purple-400" />
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Configurar Batalla del Conocimiento (2 Equipos)
                  </h2>
                  <p className="text-sm text-slate-300">
                    Dos equipos compiten por turnos respondiendo preguntas con bonificación por rapidez.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="team-a" className="block text-xs font-medium text-sky-300 mb-1.5">
                    Nombre del Equipo 1 (Azul)
                  </label>
                  <input
                    id="team-a"
                    type="text"
                    value={teamAName}
                    onChange={(e) => setTeamAName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-sky-500/40 text-sm text-white"
                  />
                </div>
                <div>
                  <label htmlFor="team-b" className="block text-xs font-medium text-purple-300 mb-1.5">
                    Nombre del Equipo 2 (Morado)
                  </label>
                  <input
                    id="team-b"
                    type="text"
                    value={teamBName}
                    onChange={(e) => setTeamBName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-purple-500/40 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Temática de la batalla</label>
                  <div className="flex flex-wrap gap-2">
                    {(['Mixto', 'Ciencia', 'Investigación', 'Tecnología'] as const).map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setAreaFilter(area)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                          areaFilter === area
                            ? 'bg-amber-400 border-amber-300 text-slate-950'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Total de preguntas</label>
                  <div className="flex gap-2">
                    {([6, 8, 10] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setRoundCount(cnt)}
                        className={`px-4 py-2 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                          roundCount === cnt
                            ? 'bg-sky-500 border-sky-400 text-slate-950'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        {cnt} preguntas
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={startBattle}
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Iniciar Batalla del Conocimiento
              </button>
            </div>
          )}

          {phase === 'playing' && currentQ && (
            <div className="space-y-6">
              {/* Scoreboard */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div
                  className={`p-4 rounded-xl border ${
                    activeTeam === 'A' ? 'bg-sky-500/15 border-sky-400' : 'bg-[#131D31] border-slate-800'
                  }`}
                >
                  <p className="text-xs font-semibold text-sky-300">
                    {activeTeam === 'A' ? 'TURNO ACTIVO' : 'EN ESPERA'}
                  </p>
                  <p className="font-display text-lg font-bold text-white truncate">{teamAName}</p>
                  <p className="font-mono text-2xl font-bold text-white tabular-nums">{scoreA} pts</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center">
                  <p className="text-xs text-slate-400 tabular-nums">
                    Pregunta {qIndex + 1} de {matchQuestions.length} · {currentQ.area}
                  </p>
                  <p
                    className={`font-mono text-3xl font-bold tabular-nums mt-1 ${
                      secondsLeft <= 5 ? 'text-rose-400' : 'text-amber-300'
                    }`}
                  >
                    {secondsLeft}s
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    activeTeam === 'B' ? 'bg-purple-500/15 border-purple-400' : 'bg-[#131D31] border-slate-800'
                  }`}
                >
                  <p className="text-xs font-semibold text-purple-300">
                    {activeTeam === 'B' ? 'TURNO ACTIVO' : 'EN ESPERA'}
                  </p>
                  <p className="font-display text-lg font-bold text-white truncate">{teamBName}</p>
                  <p className="font-mono text-2xl font-bold text-white tabular-nums">{scoreB} pts</p>
                </div>
              </div>

              <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">{currentQ.question}</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentQ.options.map((opt, idx) => {
                    const isCorrect = idx === currentQ.correctIndex;
                    const isPicked = pickedOpt === idx;
                    const resolved = pickedOpt !== null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={resolved}
                        onClick={() => handleAnswer(idx)}
                        className={`text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                          resolved && isCorrect
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                            : resolved && isPicked && !isCorrect
                              ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                              : 'bg-slate-900/75 border-slate-700 text-slate-200 hover:border-amber-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {pickedOpt !== null && (
                  <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-amber-300">
                        {pickedOpt === -1
                          ? 'Se acabó el tiempo'
                          : pickedOpt === currentQ.correctIndex
                            ? '¡Respuesta correcta!'
                            : 'Respuesta incorrecta'}
                      </p>
                      <p className="text-sm text-slate-200">{currentQ.explanation}</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {qIndex >= matchQuestions.length - 1 ? 'Ver resultado final' : 'Siguiente turno'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {phase === 'finished' && (
            <div className="bg-[#131D31] border border-amber-400/50 rounded-2xl p-8 text-center space-y-6">
              <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
              <div>
                <p className="text-xs font-semibold text-amber-300">Batalla finalizada</p>
                <h2 className="font-display text-3xl font-bold text-white mt-1">
                  {scoreA === scoreB
                    ? '¡Empate de conocimiento!'
                    : scoreA > scoreB
                      ? `Victoria para ${teamAName}`
                      : `Victoria para ${teamBName}`}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-6 max-w-md mx-auto py-4 border-t border-b border-slate-800 tabular-nums">
                <div>
                  <p className="text-xs text-sky-300">{teamAName}</p>
                  <p className="font-mono text-3xl font-bold text-white">{scoreA}</p>
                </div>
                <div>
                  <p className="text-xs text-purple-300">{teamBName}</p>
                  <p className="font-mono text-3xl font-bold text-white">{scoreB}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Nueva batalla</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Collaborative Team Workshop */
        <div className="space-y-6">
          <IdexAssistant
            mood={collabSaved ? 'celebrating' : 'happy'}
            accentColor="sky"
            message={
              collabSaved
                ? '¡Propuesta grupal registrada! Cada integrante aportó desde su rol y el equipo sumó puntos de colaboración.'
                : 'Reúnanse en grupo de 3 o 4 aprendices, asignen cada rol y construyan una propuesta conjunta.'
            }
          />

          <div className="flex flex-wrap gap-2">
            {COLLABORATIVE_CASES.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCaseIndex(idx);
                  setCollabSaved(false);
                }}
                className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer ${
                  caseIndex === idx
                    ? 'bg-sky-500 border-sky-400 text-slate-950 font-bold'
                    : 'bg-[#131D31] border-slate-800 text-slate-300'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSaveCollab}
            className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <p className="text-xs font-semibold text-sky-300">{activeCase.area}</p>
              <h2 className="font-display text-2xl font-bold text-white mt-1">{activeCase.title}</h2>
              <p className="text-sm sm:text-base text-slate-200 mt-2 leading-relaxed">{activeCase.challenge}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {activeCase.roles.map((r) => (
                <div key={r.role} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-bold text-amber-300 inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>{r.role}</span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">{r.task}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <p className="text-xs font-semibold text-sky-300">Preguntas guía para el debate en equipo:</p>
              <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
                {activeCase.guidingQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="collab-team" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nombre del equipo
                </label>
                <input
                  id="collab-team"
                  type="text"
                  value={teamGroupName}
                  onChange={(e) => setTeamGroupName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
                />
              </div>

              <div>
                <label htmlFor="collab-prop" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Propuesta innovadora del equipo
                </label>
                <textarea
                  id="collab-prop"
                  rows={4}
                  value={teamProposal}
                  onChange={(e) => setTeamProposal(e.target.value)}
                  placeholder="Sinteticen el aporte científico, investigativo y tecnológico acordado por el grupo..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
                />
              </div>
            </div>

            {collabSaved ? (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-sm text-emerald-200 inline-flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Reto colaborativo completado (+150 puntos y +50 monedas para el equipo).</span>
              </div>
            ) : (
              <button
                type="submit"
                disabled={teamProposal.trim().length < 20}
                className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-45 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Registrar solución grupal
              </button>
            )}
          </form>
        </div>
      )}
    </div>
  );
};
