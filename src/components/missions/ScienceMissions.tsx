import React, {useState} from 'react';
import {Beaker, CheckCircle2, Eye, FlaskConical, Search, XCircle} from 'lucide-react';
import {
  SCIENCE_M1_OBJECTS,
  SCIENCE_M2_CASES,
  SCIENCE_M3_EXPERIMENTS,
  SCIENCE_M4_ITEMS,
} from '../../data/missionsContent';
import {GAME_IMAGES} from '../../data/assets';
import {IdexMood, MissionMeta} from '../../types/game';
import {GameImage} from '../SharedUI';
import {MissionShell} from './MissionShell';
import {soundEngine} from '../../utils/sound';

interface ScienceMissionProps {
  mission: MissionMeta;
  onBack: () => void;
  onComplete: (missionId: string, score: number) => void;
}

export const ScienceMissionPlayer: React.FC<ScienceMissionProps> = ({mission, onBack, onComplete}) => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <ScienceMissionInner
      key={`${mission.id}-${replayKey}`}
      mission={mission}
      onBack={onBack}
      onComplete={onComplete}
      onReplay={() => setReplayKey((k) => k + 1)}
    />
  );
};

const ScienceMissionInner: React.FC<ScienceMissionProps & {onReplay: () => void}> = ({
  mission,
  onBack,
  onComplete,
  onReplay,
}) => {
  const [completed, setCompleted] = useState(false);
  const [earnedScore, setEarnedScore] = useState(0);
  const [idexMood, setIdexMood] = useState<IdexMood>('happy');
  const [idexMessage, setIdexMessage] = useState(mission.idexIntro);
  const [idexHint, setIdexHint] = useState<string | undefined>(undefined);

  // Mission 1 state: hidden lab objects
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [activeObjId, setActiveObjId] = useState<string | null>(null);
  const [selectedConceptIdx, setSelectedConceptIdx] = useState<number | null>(null);
  const [objFeedback, setObjFeedback] = useState<string | null>(null);

  // Mission 2 state: Detectives Científicos
  const [caseIdx, setCaseIdx] = useState(0);
  const [caseChoice, setCaseChoice] = useState<number | null>(null);
  const [m2Score, setM2Score] = useState(0);

  // Mission 3 state: Experimento Secreto
  const [expIdx, setExpIdx] = useState(0);
  const [pickedReagents, setPickedReagents] = useState<string[]>([]);
  const [mixedSuccess, setMixedSuccess] = useState(false);
  const [mixError, setMixError] = useState<string | null>(null);
  const [expAnswer, setExpAnswer] = useState<number | null>(null);
  const [m3Score, setM3Score] = useState(0);

  // Mission 4 state: Verdadero o Falso
  const [tfIdx, setTfIdx] = useState(0);
  const [tfResults, setTfResults] = useState<{id: string; userAnswer: boolean; correct: boolean}[]>([]);
  const [tfPicked, setTfPicked] = useState<boolean | null>(null);

  const finish = (score: number) => {
    setEarnedScore(score);
    setCompleted(true);
    setIdexMood('celebrating');
    setIdexMessage(`¡Misión "${mission.title}" completada! Sumaste ${score} puntos de conocimiento científico.`);
    soundEngine.playMissionComplete();
    onComplete(mission.id, score);
  };

  // ---------------- MISSION 1: DESCUBRE LA CIENCIA ----------------
  if (mission.id === 'science-1') {
    const activeObj = SCIENCE_M1_OBJECTS.find((o) => o.id === activeObjId) || null;
    const unfoundNext = SCIENCE_M1_OBJECTS.find((o) => !foundIds.includes(o.id));

    const handleConceptSelect = (idx: number) => {
      if (!activeObj || foundIds.includes(activeObj.id)) return;
      setSelectedConceptIdx(idx);
      if (idx === activeObj.correctOptionIndex) {
        soundEngine.playCorrect();
        const updated = [...foundIds, activeObj.id];
        setFoundIds(updated);
        setObjFeedback(activeObj.explanation);
        setIdexMood('celebrating');
        setIdexMessage(`¡Bien! Identificaste el ${activeObj.name}: ${activeObj.explanation}`);
      } else {
        soundEngine.playWrong();
        setObjFeedback('Intenta otra función: piensa en qué fenómeno permite estudiar este instrumento.');
        setIdexMood('hint');
        setIdexMessage('Revisa para qué sirve exactamente ese objeto en el laboratorio.');
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint={unfoundNext ? `Objeto pendiente: ${unfoundNext.hint}` : undefined}
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Lab Scene */}
          <div className="lg:col-span-7 bg-[#131D31] border border-slate-800 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Search className="w-4 h-4 text-sky-400" />
                <span>Haz clic en los 5 puntos luminosos del laboratorio</span>
              </span>
              <span className="font-mono font-bold text-sky-300">
                {foundIds.length} / {SCIENCE_M1_OBJECTS.length} descubiertos
              </span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-700 aspect-video bg-slate-950">
              <GameImage
                src={GAME_IMAGES.worldScience}
                alt="Laboratorio interactivo de El Universo de la Ciencia"
                className="w-full h-full object-cover"
                fallbackTitle="Escena de Laboratorio Científico"
              />
              <div className="absolute inset-0 bg-slate-950/20" />

              {SCIENCE_M1_OBJECTS.map((obj, index) => {
                const isFound = foundIds.includes(obj.id);
                const isSelected = activeObjId === obj.id;
                return (
                  <button
                    key={obj.id}
                    type="button"
                    style={{left: `${obj.xPercent}%`, top: `${obj.yPercent}%`}}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveObjId(obj.id);
                      setSelectedConceptIdx(null);
                      setObjFeedback(isFound ? obj.explanation : null);
                      setIdexMood('explaining');
                      setIdexMessage(`Observas el objeto: ${obj.name}. Relaciónalo con su concepto científico.`);
                    }}
                    aria-label={`Inspeccionar ${obj.name}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-transform cursor-pointer ${
                      isFound
                        ? 'bg-emerald-500 border-white text-slate-950 scale-95'
                        : isSelected
                          ? 'bg-amber-400 border-white text-slate-950 scale-110'
                          : 'bg-sky-500/90 border-white text-slate-950 hover:scale-110'
                    }`}
                  >
                    {isFound ? '✓' : index + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {SCIENCE_M1_OBJECTS.map((obj) => {
                const isFound = foundIds.includes(obj.id);
                return (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveObjId(obj.id);
                      setSelectedConceptIdx(null);
                      setObjFeedback(isFound ? obj.explanation : null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isFound
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                        : activeObjId === obj.id
                          ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {obj.name} {isFound ? '· Listo' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Concept Matching Panel */}
          <div className="lg:col-span-5 bg-[#131D31] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
            {activeObj ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-sky-300">Elemento seleccionado</p>
                  <h2 className="font-display text-2xl font-bold text-white mt-0.5">{activeObj.name}</h2>
                  <p className="text-xs text-slate-400 mt-1">Concepto clave: {activeObj.concept}</p>
                </div>

                <p className="text-sm font-medium text-slate-200">
                  ¿Cuál es su función principal dentro de la ciencia?
                </p>

                <div className="space-y-2.5">
                  {activeObj.options.map((opt, idx) => {
                    const isCorrect = idx === activeObj.correctOptionIndex;
                    const alreadyFound = foundIds.includes(activeObj.id);
                    const pickedThis = selectedConceptIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={alreadyFound}
                        onClick={() => handleConceptSelect(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${
                          alreadyFound && isCorrect
                            ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                            : pickedThis && !isCorrect
                              ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                              : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-sky-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {objFeedback && (
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {objFeedback}
                  </div>
                )}
              </div>
            ) : (
              <div className="my-auto text-center py-10 space-y-2">
                <Eye className="w-8 h-8 text-sky-400 mx-auto" />
                <p className="font-display text-lg font-bold text-white">Explora el laboratorio</p>
                <p className="text-sm text-slate-400">
                  Selecciona cualquiera de los 5 marcadores numerados en la escena para descubrir su función científica.
                </p>
              </div>
            )}

            {foundIds.length === SCIENCE_M1_OBJECTS.length && (
              <button
                type="button"
                onClick={() => finish(mission.pointsReward)}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
              >
                Reclamar recompensa de la misión
              </button>
            )}
          </div>
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 2: DETECTIVES CIENTÍFICOS ----------------
  if (mission.id === 'science-2') {
    const current = SCIENCE_M2_CASES[caseIdx];
    const answered = caseChoice !== null;
    const isLast = caseIdx === SCIENCE_M2_CASES.length - 1;

    const handlePick = (idx: number) => {
      if (answered) return;
      setCaseChoice(idx);
      if (idx === current.correctIndex) {
        soundEngine.playCorrect();
        setM2Score((s) => s + 40);
        setIdexMood('celebrating');
        setIdexMessage(`¡Exacto! ${current.explanation}`);
      } else {
        soundEngine.playWrong();
        setM2Score((s) => s + 15);
        setIdexMood('explaining');
        setIdexMessage(`Observa la explicación científica: ${current.explanation}`);
      }
    };

    const nextCase = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(Math.max(mission.pointsReward, m2Score));
      } else {
        setCaseIdx((i) => i + 1);
        setCaseChoice(null);
        setIdexMood('thinking');
        setIdexMessage('Analiza el siguiente caso cotidiano con mente de detective científico.');
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint={current.hint}
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Caso {caseIdx + 1} de {SCIENCE_M2_CASES.length}
            </span>
            <span className="font-mono font-bold text-sky-300">Puntaje parcial: {m2Score} pts</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Custom SVG mini-diagram per everyday phenomenon */}
            <div className="md:col-span-4 rounded-xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col items-center justify-center text-center min-h-[200px]">
              {current.iconType === 'ice' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <rect x="28" y="24" width="46" height="46" rx="8" fill="#7DD3FC" opacity="0.85" />
                  <rect x="34" y="30" width="20" height="20" rx="4" fill="#E0F2FE" opacity="0.7" />
                  <path d="M22 92 Q60 80 98 92 L98 104 L22 104 Z" fill="#0EA5E9" opacity="0.75" />
                  <circle cx="88" cy="40" r="10" fill="#FBBF24" />
                </svg>
              )}
              {current.iconType === 'plant' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <circle cx="92" cy="26" r="12" fill="#FBBF24" />
                  <rect x="57" y="48" width="6" height="46" fill="#22C55E" />
                  <ellipse cx="42" cy="56" rx="18" ry="9" transform="rotate(-25 42 56)" fill="#4ADE80" />
                  <ellipse cx="78" cy="64" rx="18" ry="9" transform="rotate(25 78 64)" fill="#22C55E" />
                  <rect x="24" y="94" width="72" height="12" rx="4" fill="#78350F" />
                </svg>
              )}
              {current.iconType === 'rainbow' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <path d="M18 86 A42 42 0 0 1 102 86" fill="none" stroke="#EF4444" strokeWidth="6" />
                  <path d="M24 86 A36 36 0 0 1 96 86" fill="none" stroke="#FBBF24" strokeWidth="6" />
                  <path d="M30 86 A30 30 0 0 1 90 86" fill="none" stroke="#22C55E" strokeWidth="6" />
                  <path d="M36 86 A24 24 0 0 1 84 86" fill="none" stroke="#38BDF8" strokeWidth="6" />
                </svg>
              )}
              {current.iconType === 'body' && (
                <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                  <circle cx="60" cy="60" r="38" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 4" />
                  <path d="M22 62 L42 62 L50 38 L62 84 L72 52 L80 62 L98 62" fill="none" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <span className="text-xs text-slate-400 mt-3">{current.scenario}</span>
            </div>

            <div className="md:col-span-8 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">{current.question}</h2>
              <div className="space-y-3">
                {current.options.map((opt, idx) => {
                  const isCorrect = idx === current.correctIndex;
                  const isPicked = caseChoice === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                        answered && isCorrect
                          ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                          : answered && isPicked && !isCorrect
                            ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                            : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-sky-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-800">
                  <p className="text-xs sm:text-sm text-sky-200">{current.explanation}</p>
                  <button
                    type="button"
                    onClick={nextCase}
                    className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isLast ? 'Finalizar misión' : 'Siguiente caso'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 3: EXPERIMENTO SECRETO ----------------
  if (mission.id === 'science-3') {
    const exp = SCIENCE_M3_EXPERIMENTS[expIdx];
    const isLast = expIdx === SCIENCE_M3_EXPERIMENTS.length - 1;

    const toggleReagent = (id: string) => {
      if (mixedSuccess) return;
      soundEngine.playClick();
      setMixError(null);
      setPickedReagents((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 2) return [prev[1], id];
        return [...prev, id];
      });
    };

    const handleMix = () => {
      if (pickedReagents.length !== 2) {
        setMixError('Selecciona exactamente 2 elementos para combinar en el matraz.');
        soundEngine.playWrong();
        return;
      }
      const matches = exp.correctPair.every((req) => pickedReagents.includes(req));
      if (matches) {
        soundEngine.playCorrect();
        setMixedSuccess(true);
        setMixError(null);
        setIdexMood('celebrating');
        setIdexMessage(`¡Reacción lograda! ${exp.reactionTitle}. Observa el matraz y responde la pregunta.`);
      } else {
        soundEngine.playWrong();
        setMixError('Esa combinación no produce la reacción buscada. Prueba con otros dos reactivos.');
        setIdexMood('hint');
        setIdexMessage('Observa bien qué combinación responde al objetivo del ensayo.');
      }
    };

    const handleExpQuestion = (idx: number) => {
      if (expAnswer !== null) return;
      setExpAnswer(idx);
      if (idx === exp.correctAnswerIndex) {
        soundEngine.playCorrect();
        setM3Score((s) => s + 60);
        setIdexMood('celebrating');
        setIdexMessage(exp.explanation);
      } else {
        soundEngine.playWrong();
        setM3Score((s) => s + 25);
        setIdexMood('explaining');
        setIdexMessage(exp.explanation);
      }
    };

    const nextExperiment = () => {
      soundEngine.playClick();
      if (isLast) {
        finish(Math.max(mission.pointsReward, m3Score));
      } else {
        setExpIdx((i) => i + 1);
        setPickedReagents([]);
        setMixedSuccess(false);
        setMixError(null);
        setExpAnswer(null);
        setIdexMood('happy');
        setIdexMessage('Prepara el siguiente experimento virtual en el banco de laboratorio.');
      }
    };

    return (
      <MissionShell
        mission={mission}
        idexMood={idexMood}
        idexMessage={idexMessage}
        idexHint={`Objetivo del ensayo: ${exp.goal}`}
        completed={completed}
        earnedScore={earnedScore}
        onBack={onBack}
        onFinishMission={finish}
        onReplay={onReplay}
      >
        <div className="bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Experimento {expIdx + 1} de {SCIENCE_M3_EXPERIMENTS.length}
            </span>
            <span className="font-mono font-bold text-sky-300">Puntaje: {m3Score} pts</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Reagent Workbench */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-white">{exp.title}</h2>
              <p className="text-sm text-slate-300">{exp.goal}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exp.reagents.map((r) => {
                  const selected = pickedReagents.includes(r.id);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      disabled={mixedSuccess}
                      onClick={() => toggleReagent(r.id)}
                      className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-sky-500/20 border-sky-400 text-white'
                          : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{backgroundColor: r.color}}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium">{r.label}</span>
                    </button>
                  );
                })}
              </div>

              {mixError && <p className="text-xs font-medium text-rose-400">{mixError}</p>}

              {!mixedSuccess && (
                <button
                  type="button"
                  onClick={handleMix}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4" />
                  <span>Mezclar en el matraz</span>
                </button>
              )}
            </div>

            {/* Animated Virtual Flask Display */}
            <div className="lg:col-span-6 rounded-xl bg-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-center text-center min-h-[260px]">
              <div className="relative w-36 h-40 flex items-center justify-center mb-4">
                <svg viewBox="0 0 120 140" className="w-36 h-40" aria-hidden="true">
                  {/* Balloon for fermentation */}
                  {mixedSuccess && exp.reactionVisual === 'fermentation' && (
                    <ellipse cx="60" cy="24" rx="22" ry="20" fill="#A855F7" opacity="0.85" />
                  )}
                  {/* Flask body */}
                  <path
                    d="M46 28 L46 54 L20 116 Q16 126 28 128 L92 128 Q104 126 100 116 L74 54 L74 28 Z"
                    fill="#0F172A"
                    stroke="#94A3B8"
                    strokeWidth="3"
                  />
                  {/* Liquid inside */}
                  <path
                    d="M27 100 L93 100 L99 116 Q102 124 91 125 L29 125 Q18 124 21 116 Z"
                    fill={
                      mixedSuccess
                        ? exp.reactionVisual === 'foam'
                          ? '#38BDF8'
                          : exp.reactionVisual === 'emulsion'
                            ? '#34D399'
                            : '#C084FC'
                        : pickedReagents.length > 0
                          ? '#1E3A8A'
                          : '#1E293B'
                    }
                    opacity="0.85"
                  />
                  {/* Bubbles if reaction happened */}
                  {mixedSuccess && (
                    <>
                      <circle cx="48" cy="108" r="4" fill="#E0F2FE" />
                      <circle cx="62" cy="96" r="5" fill="#E0F2FE" />
                      <circle cx="72" cy="110" r="3.5" fill="#E0F2FE" />
                      <circle cx="56" cy="84" r="3" fill="#E0F2FE" />
                    </>
                  )}
                </svg>
              </div>

              {mixedSuccess ? (
                <div className="space-y-1">
                  <p className="text-sm font-bold text-emerald-300 inline-flex items-center gap-1.5">
                    <Beaker className="w-4 h-4" />
                    <span>{exp.reactionTitle}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md">{exp.reactionDescription}</p>
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  {pickedReagents.length === 0
                    ? 'Matraz vacío. Elige dos ingredientes de la izquierda.'
                    : `Ingredientes listos en el matraz: ${pickedReagents.length}/2`}
                </p>
              )}
            </div>
          </div>

          {/* Follow-up observation question */}
          {mixedSuccess && (
            <div className="pt-6 border-t border-slate-800 space-y-4">
              <h3 className="font-display text-lg font-bold text-white">{exp.followUpQuestion}</h3>
              <div className="grid grid-cols-1 gap-2.5">
                {exp.options.map((opt, idx) => {
                  const answered = expAnswer !== null;
                  const isCorrect = idx === exp.correctAnswerIndex;
                  const isPicked = expAnswer === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleExpQuestion(idx)}
                      className={`p-3.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                        answered && isCorrect
                          ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                          : answered && isPicked && !isCorrect
                            ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                            : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-sky-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {expAnswer !== null && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs sm:text-sm text-sky-200">{exp.explanation}</p>
                  <button
                    type="button"
                    onClick={nextExperiment}
                    className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isLast ? 'Terminar laboratorio' : 'Siguiente ensayo'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </MissionShell>
    );
  }

  // ---------------- MISSION 4: VERDADERO O FALSO ----------------
  const tfItem = SCIENCE_M4_ITEMS[tfIdx];
  const allTfDone = tfResults.length === SCIENCE_M4_ITEMS.length;

  const handleTfPick = (val: boolean) => {
    if (tfPicked !== null) return;
    setTfPicked(val);
    const isCorrect = val === tfItem.isTrue;
    if (isCorrect) {
      soundEngine.playCorrect();
      setIdexMood('celebrating');
      setIdexMessage(`¡Correcto! ${tfItem.explanation}`);
    } else {
      soundEngine.playWrong();
      setIdexMood('explaining');
      setIdexMessage(`Aclaración científica: ${tfItem.explanation}`);
    }
    setTfResults((prev) => [...prev, {id: tfItem.id, userAnswer: val, correct: isCorrect}]);
  };

  const handleNextTf = () => {
    soundEngine.playClick();
    if (tfIdx < SCIENCE_M4_ITEMS.length - 1) {
      setTfIdx((i) => i + 1);
      setTfPicked(null);
      setIdexMood('thinking');
      setIdexMessage('Evalúa con criterio científico la siguiente afirmación.');
    }
  };

  const correctCount = tfResults.filter((r) => r.correct).length;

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
        {!allTfDone || tfPicked !== null ? (
          <>
            <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
              <span>
                Afirmación {tfIdx + 1} de {SCIENCE_M4_ITEMS.length}
              </span>
              <span className="font-mono font-bold text-sky-300">Aciertos: {correctCount}</span>
            </div>

            <blockquote className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
              «{tfItem.statement}»
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                disabled={tfPicked !== null}
                onClick={() => handleTfPick(true)}
                className={`p-4 rounded-xl border text-base font-bold transition-colors cursor-pointer ${
                  tfPicked !== null && tfItem.isTrue
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                    : tfPicked === true && !tfItem.isTrue
                      ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                      : 'bg-slate-900 border-slate-700 text-white hover:border-sky-400'
                }`}
              >
                Verdadero
              </button>
              <button
                type="button"
                disabled={tfPicked !== null}
                onClick={() => handleTfPick(false)}
                className={`p-4 rounded-xl border text-base font-bold transition-colors cursor-pointer ${
                  tfPicked !== null && !tfItem.isTrue
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                    : tfPicked === false && tfItem.isTrue
                      ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                      : 'bg-slate-900 border-slate-700 text-white hover:border-sky-400'
                }`}
              >
                Falso
              </button>
            </div>

            {tfPicked !== null && (
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <p className="text-sm text-sky-200">{tfItem.explanation}</p>

                {tfIdx < SCIENCE_M4_ITEMS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNextTf}
                    className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer"
                  >
                    Siguiente afirmación
                  </button>
                ) : (
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-white">
                      Resumen completo de respuestas
                    </h3>
                    <div className="space-y-2">
                      {SCIENCE_M4_ITEMS.map((item, i) => {
                        const res = tfResults[i];
                        return (
                          <div
                            key={item.id}
                            className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3"
                          >
                            {res?.correct ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                            )}
                            <div className="text-xs sm:text-sm">
                              <p className="font-semibold text-white">{item.statement}</p>
                              <p className="text-slate-300 mt-1">{item.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => finish(Math.max(mission.pointsReward, correctCount * 35))}
                      className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
                    >
                      Completar misión y sumar puntos
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        ) : null}
      </div>
    </MissionShell>
  );
};
