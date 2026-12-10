import React, {useState} from 'react';
import {ArrowDown, ArrowUp, CheckCircle2, Cpu, Leaf, TriangleAlert} from 'lucide-react';
import {
  TECH_M1_INVENTIONS,
  TECH_M2_TIMELINES,
  TECH_M3_CASES,
  TECH_M4_GREEN_OPTIONS,
  TECH_M5_BLOCKS,
  TECH_M5_PROBLEMS,
} from '../../data/missionsContent';
import {IdexMood, MissionMeta} from '../../types/game';
import {MissionShell} from './MissionShell';
import {soundEngine} from '../../utils/sound';

interface TechnologyMissionProps {
  mission: MissionMeta;
  onBack: () => void;
  onComplete: (missionId: string, score: number) => void;
}

export const TechnologyMissionPlayer: React.FC<TechnologyMissionProps> = ({
  mission,
  onBack,
  onComplete,
}) => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <TechnologyMissionInner
      key={`${mission.id}-${replayKey}`}
      mission={mission}
      onBack={onBack}
      onComplete={onComplete}
      onReplay={() => setReplayKey((k) => k + 1)}
    />
  );
};

const TechnologyMissionInner: React.FC<TechnologyMissionProps & {onReplay: () => void}> = ({
  mission,
  onBack,
  onComplete,
  onReplay,
}) => {
  const [completed, setCompleted] = useState(false);
  const [earnedScore, setEarnedScore] = useState(0);
  const [idexMood, setIdexMood] = useState<IdexMood>('happy');
  const [idexMessage, setIdexMessage] = useState(mission.idexIntro);

  // Mission 1: Identifica el invento
  const [invIdx, setInvIdx] = useState(0);
  const [invChoice, setInvChoice] = useState<number | null>(null);
  const [invScore, setInvScore] = useState(0);

  // Mission 2: Del pasado al futuro (timeline ordering)
  const [tlIdx, setTlIdx] = useState(0);
  const [tlItems, setTlItems] = useState(() => {
    const arr = [...TECH_M2_TIMELINES[0].correctOrder];
    return [arr[2], arr[0], arr[3], arr[1]];
  });
  const [tlCheck, setTlCheck] = useState<boolean[] | null>(null);

  // Mission 3: Tecnología en la vida cotidiana
  const [dtIdx, setDtIdx] = useState(0);
  const [dtChoice, setDtChoice] = useState<number | null>(null);
  const [dtScore, setDtScore] = useState(0);

  // Mission 4: Salva el planeta
  const [activeGreenIds, setActiveGreenIds] = useState<string[]>([]);
  const [planetVerified, setPlanetVerified] = useState(false);

  // Mission 5: Inventa el futuro
  const [selectedProblemId, setSelectedProblemId] = useState(TECH_M5_PROBLEMS[0].id);
  const [selectedBlocks, setSelectedBlocks] = useState<string[]>(['blk-sensors', 'blk-solar']);
  const [prototypeName, setPrototypeName] = useState('');
  const [prototypeDesc, setPrototypeDesc] = useState('');
  const [designError, setDesignError] = useState('');

  const finish = (score: number) => {
    setEarnedScore(score);
    setCompleted(true);
    setIdexMood('celebrating');
    setIdexMessage(`¡Innovación lograda! Superaste "${mission.title}" y obtuviste ${score} puntos.`);
    soundEngine.playMissionComplete();
    onComplete(mission.id, score);
  };

  // ---------------- MISSION 1: IDENTIFICA EL INVENTO ----------------
  if (mission.id === 'tech-1') {
    const card = TECH_M1_INVENTIONS[invIdx];
    const isLast = invIdx === TECH_M1_INVENTIONS.length - 1;

    const pickOption = (idx: number) => {
      if (invChoice !== null) return;
      setInvChoice(idx);
      if (idx === card.correctIndex) {
        soundEngine.playCorrect();
        setInvScore((s) => s + 35);
        setIdexMood('celebrating');
        setIdexMessage(card.explanation);
      } else {
        soundEngine.playWrong();
        setInvScore((s) => s + 15);
        setIdexMood('explaining');
        setIdexMessage(card.explanation);
      }
    };

    const nextInvention = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(Math.max(mission.pointsReward, invScore));
      } else {
        setInvIdx((i) => i + 1);
        setInvChoice(null);
        setIdexMood('thinking');
        setIdexMessage('Observa el nuevo invento y selecciona su función tecnológica.');
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Invento {invIdx + 1} de {TECH_M1_INVENTIONS.length} · {card.era}
            </span>
            <span className="font-mono font-bold text-amber-300">Puntaje: {invScore} pts</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 rounded-xl bg-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[200px]">
              {card.visualKey === 'solar' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <circle cx="92" cy="24" r="12" fill="#FBBF24" />
                  <polygon points="18,86 40,48 102,48 80,86" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2" />
                  <line x1="48" y1="48" x2="28" y2="86" stroke="#BAE6FD" strokeWidth="1.5" />
                  <line x1="74" y1="48" x2="54" y2="86" stroke="#BAE6FD" strokeWidth="1.5" />
                  <line x1="29" y1="67" x2="91" y2="67" stroke="#BAE6FD" strokeWidth="1.5" />
                </svg>
              )}
              {card.visualKey === 'printer3d' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <rect x="22" y="20" width="76" height="80" rx="6" fill="none" stroke="#94A3B8" strokeWidth="4" />
                  <line x1="22" y1="44" x2="98" y2="44" stroke="#FBBF24" strokeWidth="3" />
                  <rect x="54" y="36" width="12" height="18" fill="#38BDF8" />
                  <rect x="44" y="72" width="32" height="22" rx="3" fill="#A855F7" />
                </svg>
              )}
              {card.visualKey === 'robotarm' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <rect x="28" y="92" width="64" height="12" rx="4" fill="#475569" />
                  <line x1="44" y1="92" x2="40" y2="54" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />
                  <line x1="40" y1="54" x2="78" y2="34" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="40" cy="54" r="6" fill="#F8FAFC" />
                  <circle cx="78" cy="34" r="5" fill="#F8FAFC" />
                </svg>
              )}
              {card.visualKey === 'iot' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <rect x="44" y="54" width="32" height="44" rx="6" fill="#0EA5E9" />
                  <path d="M40 44 A24 24 0 0 1 80 44" fill="none" stroke="#FBBF24" strokeWidth="3" />
                  <path d="M30 34 A36 36 0 0 1 90 34" fill="none" stroke="#FBBF24" strokeWidth="3" opacity="0.7" />
                  <circle cx="60" cy="76" r="6" fill="#F8FAFC" />
                </svg>
              )}
              {card.visualKey === 'turbine' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <line x1="60" y1="48" x2="60" y2="104" stroke="#CBD5E1" strokeWidth="5" />
                  <line x1="60" y1="48" x2="60" y2="14" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                  <line x1="60" y1="48" x2="88" y2="68" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                  <line x1="60" y1="48" x2="32" y2="68" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="60" cy="48" r="5" fill="#FBBF24" />
                </svg>
              )}
              <p className="font-display text-lg font-bold text-white mt-3 text-center">{card.name}</p>
            </div>

            <div className="md:col-span-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-white">{card.question}</h2>
              <div className="space-y-3">
                {card.options.map((opt, idx) => {
                  const answered = invChoice !== null;
                  const isCorrect = idx === card.correctIndex;
                  const isPicked = invChoice === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => pickOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                        answered && isCorrect
                          ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                          : answered && isPicked && !isCorrect
                            ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                            : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-amber-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {invChoice !== null && (
                <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-amber-200">{card.explanation}</p>
                  <button
                    type="button"
                    onClick={nextInvention}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isLast ? 'Finalizar galería' : 'Siguiente invento'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 2: DEL PASADO AL FUTURO ----------------
  if (mission.id === 'tech-2') {
    const timeline = TECH_M2_TIMELINES[tlIdx];
    const isLast = tlIdx === TECH_M2_TIMELINES.length - 1;
    const allCorrect = tlCheck !== null && tlCheck.every(Boolean);

    const moveItem = (idx: number, delta: -1 | 1) => {
      const target = idx + delta;
      if (target < 0 || target >= tlItems.length || allCorrect) return;
      soundEngine.playClick();
      const next = [...tlItems];
      [next[idx], next[target]] = [next[target], next[idx]];
      setTlItems(next);
      setTlCheck(null);
    };

    const verifyTimeline = () => {
      const matches = tlItems.map((item, idx) => item.id === timeline.correctOrder[idx].id);
      setTlCheck(matches);
      if (matches.every(Boolean)) {
        soundEngine.playCorrect();
        setIdexMood('celebrating');
        setIdexMessage('¡Línea histórica exacta! Observa en qué época surgió cada avance.');
      } else {
        soundEngine.playWrong();
        setIdexMood('hint');
        setIdexMessage('Revisa qué invento tuvo que existir primero para hacer posible al siguiente.');
      }
    };

    const nextTimeline = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(mission.pointsReward);
      } else {
        const nextArr = [...TECH_M2_TIMELINES[tlIdx + 1].correctOrder];
        setTlIdx((i) => i + 1);
        setTlItems([nextArr[2], nextArr[0], nextArr[3], nextArr[1]]);
        setTlCheck(null);
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-amber-300 font-semibold">
                Secuencia {tlIdx + 1} de {TECH_M2_TIMELINES.length}
              </p>
              <h2 className="font-display text-xl font-bold text-white">{timeline.theme}</h2>
              <p className="text-xs text-slate-400 mt-1">Ordena del invento más antiguo (arriba) al más reciente (abajo).</p>
            </div>
            {!allCorrect && (
              <button
                type="button"
                onClick={verifyTimeline}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Comprobar orden histórico
              </button>
            )}
          </div>

          <div className="space-y-3">
            {tlItems.map((item, idx) => {
              const status = tlCheck ? tlCheck[idx] : null;
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-4 p-4 rounded-xl border ${
                    status === true
                      ? 'bg-emerald-500/15 border-emerald-400'
                      : status === false
                        ? 'bg-rose-500/15 border-rose-400'
                        : 'bg-slate-900/75 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-slate-800 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      {allCorrect && (
                        <p className="text-xs text-emerald-200 mt-0.5">
                          {item.period} · {item.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {!allCorrect && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        aria-label={`Subir ${item.label}`}
                        onClick={() => moveItem(idx, -1)}
                        className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === tlItems.length - 1}
                        aria-label={`Bajar ${item.label}`}
                        onClick={() => moveItem(idx, 1)}
                        className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allCorrect && (
            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={nextTimeline}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                {isLast ? 'Finalizar misión' : 'Siguiente línea de tiempo'}
              </button>
            </div>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 3: TECNOLOGÍA EN LA VIDA COTIDIANA ----------------
  if (mission.id === 'tech-3') {
    const item = TECH_M3_CASES[dtIdx];
    const isLast = dtIdx === TECH_M3_CASES.length - 1;

    const pickDt = (idx: number) => {
      if (dtChoice !== null) return;
      setDtChoice(idx);
      if (idx === item.correctIndex) {
        soundEngine.playCorrect();
        setDtScore((s) => s + 55);
        setIdexMood('celebrating');
        setIdexMessage(item.explanation);
      } else {
        soundEngine.playWrong();
        setDtScore((s) => s + 20);
        setIdexMood('explaining');
        setIdexMessage(item.explanation);
      }
    };

    const nextDt = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(Math.max(mission.pointsReward, dtScore));
      } else {
        setDtIdx((i) => i + 1);
        setDtChoice(null);
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Situación {dtIdx + 1} de {TECH_M3_CASES.length}
            </span>
            <span className="font-mono font-bold text-amber-300">Puntaje: {dtScore} pts</span>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 text-base text-slate-100 leading-relaxed">
            {item.situation}
          </div>

          <h2 className="font-display text-xl font-bold text-white">{item.question}</h2>

          <div className="space-y-3">
            {item.options.map((opt, idx) => {
              const answered = dtChoice !== null;
              const isCorrect = idx === item.correctIndex;
              const isPicked = dtChoice === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => pickDt(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                    answered && isCorrect
                      ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                      : answered && isPicked && !isCorrect
                        ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                        : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-amber-400'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {dtChoice !== null && (
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-amber-200">{item.explanation}</p>
              <button
                type="button"
                onClick={nextDt}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isLast ? 'Finalizar análisis' : 'Siguiente situación'}
              </button>
            </div>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 4: SALVA EL PLANETA ----------------
  if (mission.id === 'tech-4') {
    const rawIndex = activeGreenIds.reduce((acc, id) => {
      const opt = TECH_M4_GREEN_OPTIONS.find((o) => o.id === id);
      return acc + (opt ? opt.impactDelta : 0);
    }, 0);
    const sustainabilityPct = Math.max(0, Math.min(100, rawIndex));
    const hasPolluting = activeGreenIds.some((id) => {
      const opt = TECH_M4_GREEN_OPTIONS.find((o) => o.id === id);
      return opt && !opt.isSustainable;
    });
    const allFiveGreenSelected =
      TECH_M4_GREEN_OPTIONS.filter((o) => o.isSustainable).every((o) => activeGreenIds.includes(o.id)) &&
      !hasPolluting;

    const toggleOption = (id: string) => {
      if (planetVerified) return;
      soundEngine.playClick();
      const opt = TECH_M4_GREEN_OPTIONS.find((o) => o.id === id)!;
      setActiveGreenIds((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
        if (!prev.includes(id)) {
          if (opt.isSustainable) {
            soundEngine.playCorrect();
            setIdexMood('happy');
            setIdexMessage(`Excelente elección: ${opt.feedback}`);
          } else {
            soundEngine.playWrong();
            setIdexMood('hint');
            setIdexMessage(`Cuidado ambiental: ${opt.feedback}`);
          }
        }
        return next;
      });
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint="Activa las 5 tecnologías limpias y desactiva las 2 opciones contaminantes para alcanzar 100%."
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Live City Sustainability Meter */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-400" />
                <span className="font-display text-lg font-bold text-white">
                  Índice de Sostenibilidad de la Ciudad
                </span>
              </div>
              <span className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
                {sustainabilityPct}% · {allFiveGreenSelected ? 'ÓPTIMO' : hasPolluting ? 'ALERTA CONTAMINACIÓN' : 'EN PROGRESO'}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  hasPolluting ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{width: `${sustainabilityPct}%`}}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {TECH_M4_GREEN_OPTIONS.map((opt) => {
              const active = activeGreenIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleOption(opt.id)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active && opt.isSustainable
                      ? 'bg-emerald-500/15 border-emerald-400 text-white'
                      : active && !opt.isSustainable
                        ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                        : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-white">{opt.name}</span>
                    {active &&
                      (opt.isSustainable ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Sostenible</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300 shrink-0">
                          <TriangleAlert className="w-3.5 h-3.5" />
                          <span>Contaminante</span>
                        </span>
                      ))}
                  </div>
                  <p className="text-xs text-slate-400">{opt.description}</p>
                </button>
              );
            })}
          </div>

          {allFiveGreenSelected && (
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setPlanetVerified(true);
                  finish(mission.pointsReward);
                }}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Activar ciudad sostenible al 100%
              </button>
            </div>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 5: INVENTA EL FUTURO ----------------
  const toggleBlock = (id: string) => {
    soundEngine.playClick();
    setSelectedBlocks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]));
  };

  const handleSubmitPrototype = (e: React.FormEvent) => {
    e.preventDefault();
    if (prototypeName.trim().length < 3 || prototypeDesc.trim().length < 15 || selectedBlocks.length < 2) {
      setDesignError(
        'Elige al menos 2 componentes tecnológicos, escribe el nombre de tu invento y explica su funcionamiento (mínimo 15 caracteres).'
      );
      soundEngine.playWrong();
      return;
    }
    setDesignError('');
    finish(mission.pointsReward);
  };

  return (
    <MissionShell
      mission={mission}
      idexMood={idexMood}
      idexMessage={idexMessage}
      completed={completed}
      earnedScore={earnedScore}
      onBack={onBack}
      onFinishMission={finish}
      onReplay={onReplay}
    >
      <form
        onSubmit={handleSubmitPrototype}
        className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-3">
          <label className="block text-sm font-bold text-white">1. Selecciona el problema que quieres resolver</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TECH_M5_PROBLEMS.map((prob) => (
              <button
                key={prob.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedProblemId(prob.id);
                }}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  selectedProblemId === prob.id
                    ? 'bg-amber-500/15 border-amber-400 text-white'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <p className="text-sm font-bold">{prob.title}</p>
                <p className="text-xs text-slate-400 mt-1">{prob.context}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-bold text-white">
            2. Combina al menos 2 bloques tecnológicos para tu solución
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TECH_M5_BLOCKS.map((blk) => {
              const active = selectedBlocks.includes(blk.id);
              return (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => toggleBlock(blk.id)}
                  className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium inline-flex items-center gap-2 cursor-pointer ${
                    active
                      ? 'bg-sky-500/20 border-sky-400 text-white'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Cpu className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{blk.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label htmlFor="proto-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
              3. Nombre de tu invento del futuro
            </label>
            <input
              id="proto-name"
              type="text"
              maxLength={60}
              value={prototypeName}
              onChange={(e) => setPrototypeName(e.target.value)}
              placeholder="Ej. AquaSolar SENA 3000"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label htmlFor="proto-desc" className="block text-xs font-semibold text-slate-300 mb-1.5">
              4. Explica cómo funciona y a quién beneficia
            </label>
            <textarea
              id="proto-desc"
              rows={3}
              maxLength={400}
              value={prototypeDesc}
              onChange={(e) => setPrototypeDesc(e.target.value)}
              placeholder="Describe cómo se integran los componentes elegidos para mejorar la vida de las personas..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {designError && <p className="text-xs font-medium text-rose-400">{designError}</p>}

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Presentar prototipo y obtener Cristal Amarillo
        </button>
      </form>
    </MissionShell>
  );
};
