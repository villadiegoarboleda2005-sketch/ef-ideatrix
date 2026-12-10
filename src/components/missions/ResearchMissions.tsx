import React, {useMemo, useState} from 'react';
import {ArrowDown, ArrowUp, CheckCircle2, FileSearch, ShieldAlert, ShieldCheck} from 'lucide-react';
import {
  RESEARCH_M1_CASES,
  RESEARCH_M2_ROUNDS,
  RESEARCH_M3_SOURCES,
  RESEARCH_M4_STAGES,
  RESEARCH_M5_MYSTERY,
} from '../../data/missionsContent';
import {IdexMood, MissionMeta} from '../../types/game';
import {MissionShell} from './MissionShell';
import {soundEngine} from '../../utils/sound';

interface ResearchMissionProps {
  mission: MissionMeta;
  onBack: () => void;
  onComplete: (missionId: string, score: number) => void;
}

export const ResearchMissionPlayer: React.FC<ResearchMissionProps> = ({mission, onBack, onComplete}) => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <ResearchMissionInner
      key={`${mission.id}-${replayKey}`}
      mission={mission}
      onBack={onBack}
      onComplete={onComplete}
      onReplay={() => setReplayKey((k) => k + 1)}
    />
  );
};

const ResearchMissionInner: React.FC<ResearchMissionProps & {onReplay: () => void}> = ({
  mission,
  onBack,
  onComplete,
  onReplay,
}) => {
  const [completed, setCompleted] = useState(false);
  const [earnedScore, setEarnedScore] = useState(0);
  const [idexMood, setIdexMood] = useState<IdexMood>('happy');
  const [idexMessage, setIdexMessage] = useState(mission.idexIntro);

  // Mission 1: Encuentra el problema
  const [m1Idx, setM1Idx] = useState(0);
  const [m1Picked, setM1Picked] = useState<number | null>(null);
  const [m1Points, setM1Points] = useState(0);

  // Mission 2: Construye la pregunta
  const [m2Idx, setM2Idx] = useState(0);
  const [selStarter, setSelStarter] = useState<string | null>(null);
  const [selVariable, setSelVariable] = useState<string | null>(null);
  const [selContext, setSelContext] = useState<string | null>(null);
  const [m2Verified, setM2Verified] = useState(false);
  const [m2Error, setM2Error] = useState<string | null>(null);

  // Mission 3: Busca las pistas (fuentes confiables)
  const [srcIdx, setSrcIdx] = useState(0);
  const [srcChoice, setSrcChoice] = useState<boolean | null>(null);
  const [srcScore, setSrcScore] = useState(0);

  // Mission 4: Organiza la investigación (7 etapas)
  const initialShuffled = useMemo(() => {
    const arr = [...RESEARCH_M4_STAGES];
    // Deterministic clear shuffle so it's never already solved
    return [arr[2], arr[0], arr[4], arr[1], arr[6], arr[3], arr[5]];
  }, []);
  const [orderedStages, setOrderedStages] = useState(initialShuffled);
  const [stageCheckResult, setStageCheckResult] = useState<boolean[] | null>(null);

  // Mission 5: Resuelve el misterio
  const [inspectedClues, setInspectedClues] = useState<string[]>([]);
  const [mysteryChoice, setMysteryChoice] = useState<number | null>(null);

  const finish = (score: number) => {
    setEarnedScore(score);
    setCompleted(true);
    setIdexMood('celebrating');
    setIdexMessage(`¡Gran labor investigativa! Completaste "${mission.title}" con ${score} puntos.`);
    soundEngine.playMissionComplete();
    onComplete(mission.id, score);
  };

  // ---------------- MISSION 1: ENCUENTRA EL PROBLEMA ----------------
  if (mission.id === 'research-1') {
    const item = RESEARCH_M1_CASES[m1Idx];
    const isLast = m1Idx === RESEARCH_M1_CASES.length - 1;
    const pickedOpt = m1Picked !== null ? item.options[m1Picked] : null;

    const handlePick = (idx: number) => {
      if (m1Picked !== null && item.options[m1Picked].isCorrect) return;
      setM1Picked(idx);
      const opt = item.options[idx];
      if (opt.isCorrect) {
        soundEngine.playCorrect();
        setM1Points((p) => p + 80);
        setIdexMood('celebrating');
        setIdexMessage(opt.feedback);
      } else {
        soundEngine.playWrong();
        setIdexMood('hint');
        setIdexMessage(opt.feedback);
      }
    };

    const nextCase = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(Math.max(mission.pointsReward, m1Points));
      } else {
        setM1Idx((i) => i + 1);
        setM1Picked(null);
        setIdexMood('thinking');
        setIdexMessage('Analiza el segundo caso de campo e identifica el problema central.');
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint="Busca la opción que describe una causa observable y medible, no una queja o un cambio estético."
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Situación {m1Idx + 1} de {RESEARCH_M1_CASES.length}
            </span>
            <span className="font-mono font-bold text-purple-300">Puntaje: {m1Points} pts</span>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <p className="text-base text-white font-medium leading-relaxed">{item.context}</p>
            <div className="pt-2 border-t border-slate-800">
              <p className="text-xs font-semibold text-purple-300 mb-2">Observaciones de campo:</p>
              <ul className="space-y-1.5 text-sm text-slate-300 list-disc pl-5">
                {item.clues.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-white">{item.question}</h2>
            {item.options.map((opt, idx) => {
              const chosen = m1Picked === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePick(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                    chosen && opt.isCorrect
                      ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                      : chosen && !opt.isCorrect
                        ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                        : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-purple-400'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {pickedOpt?.isCorrect && (
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-emerald-300">{pickedOpt.feedback}</p>
              <button
                type="button"
                onClick={nextCase}
                className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isLast ? 'Finalizar diagnóstico' : 'Siguiente situación'}
              </button>
            </div>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 2: CONSTRUYE LA PREGUNTA ----------------
  if (mission.id === 'research-2') {
    const round = RESEARCH_M2_ROUNDS[m2Idx];
    const isLast = m2Idx === RESEARCH_M2_ROUNDS.length - 1;

    const verifyBuilder = () => {
      if (!selStarter || !selVariable || !selContext) {
        setM2Error('Selecciona una pieza en cada una de las tres columnas.');
        soundEngine.playWrong();
        return;
      }
      const isRight =
        selStarter === round.correctCombo[0] &&
        selVariable === round.correctCombo[1] &&
        selContext === round.correctCombo[2];

      if (isRight) {
        soundEngine.playCorrect();
        setM2Verified(true);
        setM2Error(null);
        setIdexMood('celebrating');
        setIdexMessage(`¡Pregunta impecable! ${round.explanation}`);
      } else {
        soundEngine.playWrong();
        setM2Error('Revisa si alguna pieza suena subjetiva, imprecisa o imposible de medir.');
        setIdexMood('hint');
        setIdexMessage('Una buena pregunta de investigación conecta una acción concreta con un resultado observable.');
      }
    };

    const nextRound = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(mission.pointsReward);
      } else {
        setM2Idx((i) => i + 1);
        setSelStarter(null);
        setSelVariable(null);
        setSelContext(null);
        setM2Verified(false);
        setM2Error(null);
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint="Evita piezas que hablen de «culpables», «mala suerte» o «todo el universo»."
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Desafío {m2Idx + 1} de {RESEARCH_M2_ROUNDS.length}
            </span>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-white">{round.problemTitle}</h2>
            <p className="text-sm text-slate-300 mt-1">{round.instruction}</p>
          </div>

          {/* Live question preview */}
          <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30">
            <p className="text-xs text-purple-300 mb-1">Vista previa de tu pregunta:</p>
            <p className="font-display text-lg font-semibold text-white">
              {selStarter || '[ 1. Inicio ]'} {selVariable || '[ 2. Variable o acción ]'}{' '}
              {selContext || '[ 3. Resultado y población ]'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Column 1 */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300">1. Enfoque inicial</p>
              {round.slots.starter.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={m2Verified}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelStarter(s);
                    setM2Error(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                    selStarter === s
                      ? 'bg-purple-500/20 border-purple-400 text-white font-semibold'
                      : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300">2. Variable o factor clave</p>
              {round.slots.variable.map((v) => (
                <button
                  key={v}
                  type="button"
                  disabled={m2Verified}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelVariable(v);
                    setM2Error(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                    selVariable === v
                      ? 'bg-purple-500/20 border-purple-400 text-white font-semibold'
                      : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>

            {/* Column 3 */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300">3. Contexto y alcance</p>
              {round.slots.context.map((c) => (
                <button
                  key={c}
                  type="button"
                  disabled={m2Verified}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelContext(c);
                    setM2Error(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                    selContext === c
                      ? 'bg-purple-500/20 border-purple-400 text-white font-semibold'
                      : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {m2Error && <p className="text-xs font-medium text-rose-400">{m2Error}</p>}

          {m2Verified ? (
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-emerald-300">{round.explanation}</p>
              <button
                type="button"
                onClick={nextRound}
                className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isLast ? 'Completar misión' : 'Siguiente construcción'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={verifyBuilder}
              className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
            >
              Validar pregunta construida
            </button>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 3: BUSCA LAS PISTAS ----------------
  if (mission.id === 'research-3') {
    const src = RESEARCH_M3_SOURCES[srcIdx];
    const isLast = srcIdx === RESEARCH_M3_SOURCES.length - 1;

    const classifySource = (reliable: boolean) => {
      if (srcChoice !== null) return;
      setSrcChoice(reliable);
      if (reliable === src.isReliable) {
        soundEngine.playCorrect();
        setSrcScore((s) => s + 35);
        setIdexMood('celebrating');
        setIdexMessage(`¡Buen ojo crítico! ${src.reason}`);
      } else {
        soundEngine.playWrong();
        setSrcScore((s) => s + 10);
        setIdexMood('explaining');
        setIdexMessage(`Criterio de verificación: ${src.reason}`);
      }
    };

    const nextSource = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(Math.max(mission.pointsReward, srcScore));
      } else {
        setSrcIdx((i) => i + 1);
        setSrcChoice(null);
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint="Revisa si tiene autor identificable, institución de respaldo, datos reales o si usa promesas exageradas."
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Fuente {srcIdx + 1} de {RESEARCH_M3_SOURCES.length}
            </span>
            <span className="font-mono font-bold text-purple-300">Puntaje: {srcScore} pts</span>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-700 space-y-3">
            <p className="text-xs text-slate-400">Autor / Origen: {src.sourceAuthor}</p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">{src.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{src.excerpt}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              disabled={srcChoice !== null}
              onClick={() => classifySource(true)}
              className={`p-4 rounded-xl border font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                srcChoice !== null && src.isReliable
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                  : srcChoice === true && !src.isReliable
                    ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                    : 'bg-slate-900 border-slate-700 text-white hover:border-emerald-400'
              }`}
            >
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Fuente Confiable</span>
            </button>

            <button
              type="button"
              disabled={srcChoice !== null}
              onClick={() => classifySource(false)}
              className={`p-4 rounded-xl border font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                srcChoice !== null && !src.isReliable
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                  : srcChoice === false && src.isReliable
                    ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                    : 'bg-slate-900 border-slate-700 text-white hover:border-rose-400'
              }`}
            >
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              <span>Fuente Dudosa / No confiable</span>
            </button>
          </div>

          {srcChoice !== null && (
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-purple-200">{src.reason}</p>
              <button
                type="button"
                onClick={nextSource}
                className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isLast ? 'Completar evaluación' : 'Siguiente fuente'}
              </button>
            </div>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 4: ORGANIZA LA INVESTIGACIÓN ----------------
  if (mission.id === 'research-4') {
    const moveStage = (index: number, delta: -1 | 1) => {
      const target = index + delta;
      if (target < 0 || target >= orderedStages.length) return;
      soundEngine.playClick();
      const next = [...orderedStages];
      [next[index], next[target]] = [next[target], next[index]];
      setOrderedStages(next);
      setStageCheckResult(null);
    };

    const verifyOrder = () => {
      const matches = orderedStages.map((st, idx) => st.id === RESEARCH_M4_STAGES[idx].id);
      setStageCheckResult(matches);
      if (matches.every(Boolean)) {
        soundEngine.playCorrect();
        finish(mission.pointsReward);
      } else {
        soundEngine.playWrong();
        const rightCount = matches.filter(Boolean).length;
        setIdexMood('hint');
        setIdexMessage(
          `Tienes ${rightCount} de 7 etapas en su posición exacta. Ajusta las marcadas en rojo siguiendo el orden lógico: observar → preguntar → buscar → recolectar → analizar → concluir.`
        );
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint="Empieza siempre por Observación e Identificación del problema, y cierra con Análisis de resultados y Conclusiones."
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-300">
              Usa las flechas para ordenar las 7 etapas del proceso investigativo de arriba (1) hacia abajo (7).
            </p>
            <button
              type="button"
              onClick={verifyOrder}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Verificar secuencia
            </button>
          </div>

          <div className="space-y-2.5">
            {orderedStages.map((stage, idx) => {
              const status = stageCheckResult ? stageCheckResult[idx] : null;
              return (
                <div
                  key={stage.id}
                  className={`flex items-center justify-between gap-4 p-3.5 rounded-xl border ${
                    status === true
                      ? 'bg-emerald-500/15 border-emerald-400'
                      : status === false
                        ? 'bg-rose-500/15 border-rose-400'
                        : 'bg-slate-900/75 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-slate-800 text-purple-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">{stage.label}</p>
                      <p className="text-xs text-slate-400 truncate">{stage.detail}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      aria-label={`Subir ${stage.label}`}
                      onClick={() => moveStage(idx, -1)}
                      className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === orderedStages.length - 1}
                      aria-label={`Bajar ${stage.label}`}
                      onClick={() => moveStage(idx, 1)}
                      className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 5: RESUELVE EL MISTERIO ----------------
  const allCluesRead = inspectedClues.length === RESEARCH_M5_MYSTERY.clues.length;
  const mysterySolved =
    mysteryChoice !== null && RESEARCH_M5_MYSTERY.options[mysteryChoice].isCorrect;

  const inspectClue = (id: string) => {
    soundEngine.playClick();
    if (!inspectedClues.includes(id)) {
      setInspectedClues((prev) => [...prev, id]);
    }
  };

  const handleMysteryPick = (idx: number) => {
    setMysteryChoice(idx);
    const opt = RESEARCH_M5_MYSTERY.options[idx];
    if (opt.isCorrect) {
      soundEngine.playCorrect();
      setIdexMood('celebrating');
      setIdexMessage(opt.feedback);
    } else {
      soundEngine.playWrong();
      setIdexMood('hint');
      setIdexMessage(opt.feedback);
    }
  };

  return (
    <MissionShell
      mission={mission}
      idexMood={idexMood}
      idexMessage={idexMessage}
      idexHint="Inspecciona las 4 pistas primero y compara qué diferencia al invernadero sur del norte."
      completed={completed}
      earnedScore={earnedScore}
      onBack={onBack}
      onFinishMission={finish}
      onReplay={onReplay}
    >
      <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-white">{RESEARCH_M5_MYSTERY.title}</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{RESEARCH_M5_MYSTERY.scenario}</p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold text-purple-300 tabular-nums">
            Inspecciona todas las tarjetas de evidencia ({inspectedClues.length}/4 revisadas)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {RESEARCH_M5_MYSTERY.clues.map((clue) => {
              const revealed = inspectedClues.includes(clue.id);
              return (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => inspectClue(clue.id)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    revealed
                      ? 'bg-slate-900 border-purple-400/60'
                      : 'bg-slate-900/50 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-purple-300 inline-flex items-center gap-1.5">
                      <FileSearch className="w-4 h-4" />
                      <span>{clue.title}</span>
                    </span>
                    {revealed && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>
                  <p className="text-sm text-slate-200">
                    {revealed ? clue.detail : 'Toca esta tarjeta para examinar la pista recolectada.'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-4">
          <h3 className="font-display text-lg font-bold text-white">{RESEARCH_M5_MYSTERY.question}</h3>
          {!allCluesRead && (
            <p className="text-xs text-amber-300">
              Consejo: abre las 4 pistas antes de responder para evitar hipótesis sin evidencia.
            </p>
          )}
          <div className="space-y-3">
            {RESEARCH_M5_MYSTERY.options.map((opt, idx) => {
              const picked = mysteryChoice === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={!allCluesRead || mysterySolved}
                  onClick={() => handleMysteryPick(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer disabled:opacity-45 ${
                    picked && opt.isCorrect
                      ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                      : picked && !opt.isCorrect
                        ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                        : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-purple-400'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {mysterySolved && (
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => finish(mission.pointsReward)}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Cerrar caso y obtener Cristal Morado
              </button>
            </div>
          )}
        </div>
      </div>
    </MissionShell>
  );
};
