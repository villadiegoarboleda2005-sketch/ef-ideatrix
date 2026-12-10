import React, {useEffect, useState} from 'react';
import {Check, Copy, Lightbulb, Pause, Play, RotateCcw, Shuffle, Sparkles} from 'lucide-react';
import {IMAGINATION_CHALLENGES} from '../data/modulesData';
import {ImaginationCategory, PlayerProfile, SharedIdea} from '../types/game';
import {IdexAssistant} from './IdexAssistant';
import {soundEngine} from '../utils/sound';

interface ImaginationLabScreenProps {
  player: PlayerProfile;
  sharedIdeas: SharedIdea[];
  onPublishIdea: (idea: SharedIdea) => void;
}

export const ImaginationLabScreen: React.FC<ImaginationLabScreenProps> = ({
  player,
  sharedIdeas,
  onPublishIdea,
}) => {
  const [activeCategory, setActiveCategory] = useState<ImaginationCategory>('combine_words');
  const challenge = IMAGINATION_CHALLENGES.find((c) => c.id === activeCategory)!;

  const [promptIndex, setPromptIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(challenge.durationSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaDesc, setIdeaDesc] = useState('');
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [justPublished, setJustPublished] = useState(false);

  useEffect(() => {
    setSecondsLeft(challenge.durationSeconds);
    setTimerRunning(false);
    setPromptIndex(0);
    setJustPublished(false);
  }, [activeCategory, challenge.durationSeconds]);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      soundEngine.playMissionComplete();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const currentPrompt = challenge.prompts[promptIndex % challenge.prompts.length];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (ideaTitle.trim().length < 3 || ideaDesc.trim().length < 15) {
      setError('Escribe un título llamativo y describe tu idea creativa (mínimo 15 caracteres).');
      soundEngine.playWrong();
      return;
    }
    setError('');
    const newIdea: SharedIdea = {
      id: `idea-${Date.now()}`,
      authorName: player.name,
      mode: player.mode,
      category: activeCategory,
      promptTitle: currentPrompt,
      ideaTitle: ideaTitle.trim(),
      ideaDescription: ideaDesc.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    soundEngine.playMissionComplete();
    onPublishIdea(newIdea);
    setIdeaTitle('');
    setIdeaDesc('');
    setTimerRunning(false);
    setJustPublished(true);
  };

  const handleCopyIdea = (idea: SharedIdea) => {
    const text = `${idea.ideaTitle} (${idea.authorName}): ${idea.ideaDescription} — Reto: ${idea.promptTitle}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(idea.id);
    soundEngine.playClick();
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      <div>
        <p className="text-xs font-medium text-amber-300 mb-1">
          Inspirado en «Generando Ideas» de Jack Foster · Pensamiento creativo
        </p>
        <h1 className="font-display text-3xl font-bold text-white">El Laboratorio de la Imaginación</h1>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl">
          Entrena tu creatividad contrarreloj, combina conceptos inesperados y comparte tus inventos en el mural del
          curso.
        </p>
      </div>

      <IdexAssistant
        mood={justPublished ? 'celebrating' : 'happy'}
        accentColor="amber"
        message={
          justPublished
            ? '¡Idea publicada en el mural! Ganaste +120 puntos, +40 monedas y la Medalla de Creatividad.'
            : challenge.fosterPrinciple
        }
      />

      {/* 5 Creative Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {IMAGINATION_CHALLENGES.map((item) => {
          const active = item.id === activeCategory;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveCategory(item.id);
              }}
              className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-amber-400 border-amber-300 text-slate-950 font-bold'
                  : 'bg-[#131D31] border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Workspace */}
        <form
          onSubmit={handlePublish}
          className="lg:col-span-7 bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-lg">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">{challenge.title}</h2>
              <p className="text-sm text-slate-300 mt-1">{challenge.instructions}</p>
            </div>

            {/* Countdown Timer */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-center shrink-0 min-w-[155px]">
              <p className="text-xs text-slate-400 mb-1">Tiempo del reto</p>
              <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums">{formattedTime}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTimerRunning((r) => !r);
                  }}
                  aria-label={timerRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTimerRunning(false);
                    setSecondsLeft(challenge.durationSeconds);
                  }}
                  aria-label="Reiniciar temporizador"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Prompt Spinner */}
          <div className="p-5 rounded-xl bg-slate-950 border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-amber-300 mb-1">Estímulo creativo activo</p>
              <p className="font-display text-lg sm:text-xl font-bold text-white">{currentPrompt}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPromptIndex((i) => (i + 1) % challenge.prompts.length);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-200 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Cambiar estímulo</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="idea-title" className="block text-xs font-semibold text-slate-300 mb-1.5">
                Nombre de tu idea o invento
              </label>
              <input
                id="idea-title"
                type="text"
                maxLength={70}
                value={ideaTitle}
                onChange={(e) => setIdeaTitle(e.target.value)}
                placeholder="Ej. EcoMochila Solar Purificadora"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label htmlFor="idea-desc" className="block text-xs font-semibold text-slate-300 mb-1.5">
                Describe cómo funciona y qué problema resuelve
              </label>
              <textarea
                id="idea-desc"
                rows={4}
                maxLength={500}
                value={ideaDesc}
                onChange={(e) => setIdeaDesc(e.target.value)}
                placeholder="Explica tu idea sin miedo a pensar diferente..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Compartir idea en el mural</span>
          </button>
        </form>

        {/* Shared Classroom Ideas Wall */}
        <div className="lg:col-span-5 bg-[#131D31] border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Mural de ideas compartidas</span>
            </h2>
            <span className="text-xs text-slate-400 tabular-nums">{sharedIdeas.length} ideas</span>
          </div>

          <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
            {sharedIdeas.map((idea) => (
              <article
                key={idea.id}
                className="p-4 rounded-xl bg-slate-900/75 border border-slate-800 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{idea.ideaTitle}</h3>
                    <p className="text-xs text-slate-400">
                      {idea.authorName} · {idea.createdAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyIdea(idea)}
                    aria-label="Copiar idea"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 cursor-pointer"
                  >
                    {copiedId === idea.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <p className="text-xs font-medium text-amber-300">Reto: {idea.promptTitle}</p>
                <p className="text-sm text-slate-200 leading-relaxed">{idea.ideaDescription}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
