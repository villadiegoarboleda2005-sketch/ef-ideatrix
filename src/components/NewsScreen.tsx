import React, {useState} from 'react';
import {CheckCircle2, ExternalLink, Newspaper, Plus, ShieldCheck, Sparkles} from 'lucide-react';
import {NewsArticle, PlayerProfile} from '../types/game';
import {IdexAssistant} from './IdexAssistant';
import {GameImage} from './SharedUI';
import {soundEngine} from '../utils/sound';

interface NewsScreenProps {
  player: PlayerProfile;
  articles: NewsArticle[];
  onAddArticle: (article: NewsArticle) => void;
  onCompleteArticle: (articleId: string) => void;
}

export const NewsScreen: React.FC<NewsScreenProps> = ({
  player,
  articles,
  onAddArticle,
  onCompleteArticle,
}) => {
  const [filter, setFilter] = useState<'all' | 'verified' | 'fictional'>('all');
  const [selectedId, setSelectedId] = useState<string>(articles[0]?.id || '');
  const [showForm, setShowForm] = useState(false);

  // 3 challenges state
  const [step1Choice, setStep1Choice] = useState<number | null>(null);
  const [step2Choice, setStep2Choice] = useState<number | null>(null);
  const [impactAnswer, setImpactAnswer] = useState('');
  const [impactSubmitted, setImpactSubmitted] = useState(false);

  // Form state for instructor/learners
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-03');
  const [source, setSource] = useState('');
  const [category, setCategory] = useState<NewsArticle['category']>('Avances tecnológicos');
  const [verificationType, setVerificationType] = useState<'verified' | 'fictional'>('verified');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [formError, setFormError] = useState('');

  const filtered = articles.filter((a) => (filter === 'all' ? true : a.verificationType === filter));
  const selected = articles.find((a) => a.id === selectedId) || filtered[0] || articles[0];
  const alreadyDone = selected ? player.completedNewsIds.includes(selected.id) : false;

  const selectArticle = (id: string) => {
    soundEngine.playClick();
    setSelectedId(id);
    setStep1Choice(null);
    setStep2Choice(null);
    setImpactAnswer('');
    setImpactSubmitted(false);
  };

  const handleSubmitImpact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    if (step1Choice === null || step2Choice === null || impactAnswer.trim().length < 10) {
      soundEngine.playWrong();
      return;
    }
    soundEngine.playMissionComplete();
    setImpactSubmitted(true);
    onCompleteArticle(selected.id);
  };

  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5 || source.trim().length < 3 || summary.trim().length < 20) {
      setFormError('Completa el título, la fuente y un resumen de al menos 20 caracteres.');
      soundEngine.playWrong();
      return;
    }

    const newItem: NewsArticle = {
      id: `news-custom-${Date.now()}`,
      title: title.trim(),
      date: date.trim() || '2026',
      source: source.trim(),
      category,
      verificationType,
      summary: summary.trim(),
      imageUrl: imageUrl.trim() || undefined,
      linkUrl: linkUrl.trim() || undefined,
      isUserAdded: true,
      challenge: {
        mainTopicQuestion: '¿Cuál es el tema central que describe esta publicación?',
        mainTopicOptions: [
          `Un desarrollo o caso vinculado a ${category.toLowerCase()}`,
          'Una receta tradicional sin relación con ciencia o tecnología',
          'Un anuncio comercial sin datos técnicos',
        ],
        mainTopicCorrectIndex: 0,
        mainTopicExplanation: `El texto aborda directamente un caso de ${category.toLowerCase()} presentado por ${source.trim()}.`,
        knowledgeQuestion: '¿Qué enfoque investigativo ayuda a aprovechar mejor esta información?',
        knowledgeOptions: [
          'Contrastar la fuente, identificar los conceptos científicos involucrados y evaluar su impacto social',
          'Repetir el titular sin leer el contenido',
          'Ignorar la fecha y el contexto del hallazgo',
        ],
        knowledgeCorrectIndex: 0,
        knowledgeExplanation: 'Analizar fuente, fundamento científico e impacto social fortalece el pensamiento crítico.',
        impactPrompt: '¿Cómo podría este avance o escenario transformar positivamente a tu comunidad o al SENA?',
      },
    };

    soundEngine.playCorrect();
    onAddArticle(newItem);
    setShowForm(false);
    setTitle('');
    setSource('');
    setImageUrl('');
    setLinkUrl('');
    setSummary('');
    setFormError('');
    selectArticle(newItem.id);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-300 mb-1">Lectura crítica · Ciencia y tecnología</p>
          <h1 className="font-display text-3xl font-bold text-white">Noticias del Futuro</h1>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Distingue entre hechos científicos verificados y escenarios ficticios de entrenamiento mientras resuelves tres
            desafíos por lectura.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowForm((s) => !s);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{showForm ? 'Cerrar formulario' : 'Agregar noticia'}</span>
        </button>
      </div>

      <IdexAssistant
        mood="explaining"
        accentColor="sky"
        message="Recuerda: las «Noticias verificadas» citan fuentes reales comprobables, mientras que los «Escenarios ficticios» son casos simulados para entrenar tu imaginación."
      />

      {showForm && (
        <form
          onSubmit={handleCreateNews}
          className="bg-[#131D31] border border-sky-500/40 rounded-2xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-white">Registrar nueva noticia o escenario</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="news-title" className="block text-xs font-medium text-slate-300 mb-1">
                Título
              </label>
              <input
                id="news-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Título claro de la noticia"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>

            <div>
              <label htmlFor="news-date" className="block text-xs font-medium text-slate-300 mb-1">
                Fecha
              </label>
              <input
                id="news-date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Ej. 2026-03"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>

            <div>
              <label htmlFor="news-source" className="block text-xs font-medium text-slate-300 mb-1">
                Fuente
              </label>
              <input
                id="news-source"
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Ej. Revista Nature / Instructor SENA"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>

            <div>
              <label htmlFor="news-type" className="block text-xs font-medium text-slate-300 mb-1">
                Clasificación de veracidad
              </label>
              <select
                id="news-type"
                value={verificationType}
                onChange={(e) => setVerificationType(e.target.value as 'verified' | 'fictional')}
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              >
                <option value="verified">Noticia actual verificada</option>
                <option value="fictional">Escenario ficticio de entrenamiento</option>
              </select>
            </div>

            <div>
              <label htmlFor="news-cat" className="block text-xs font-medium text-slate-300 mb-1">
                Categoría
              </label>
              <select
                id="news-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as NewsArticle['category'])}
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              >
                <option value="Descubrimientos científicos">Descubrimientos científicos</option>
                <option value="Inteligencia artificial">Inteligencia artificial</option>
                <option value="Avances tecnológicos">Avances tecnológicos</option>
                <option value="Inventos innovadores">Inventos innovadores</option>
                <option value="Medioambiente">Medioambiente</option>
                <option value="Investigación">Investigación</option>
              </select>
            </div>

            <div>
              <label htmlFor="news-link" className="block text-xs font-medium text-slate-300 mb-1">
                Enlace de referencia (opcional)
              </label>
              <input
                id="news-link"
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="news-img" className="block text-xs font-medium text-slate-300 mb-1">
                URL de imagen (opcional)
              </label>
              <input
                id="news-img"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>

            <div>
              <label htmlFor="news-summary" className="block text-xs font-medium text-slate-300 mb-1">
                Resumen de la noticia o escenario
              </label>
              <textarea
                id="news-summary"
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe los hechos principales o el escenario educativo..."
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
          </div>

          {formError && <p className="text-xs font-medium text-rose-400">{formError}</p>}

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer"
          >
            Publicar en Noticias del Futuro
          </button>
        </form>
      )}

      {/* Filter Bar */}
      <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 gap-1">
        {[
          {id: 'all' as const, label: 'Todas'},
          {id: 'verified' as const, label: 'Noticias verificadas'},
          {id: 'fictional' as const, label: 'Escenarios ficticios'},
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setFilter(tab.id);
            }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.id ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Article selector column */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((item) => {
            const isSelected = selected?.id === item.id;
            const isDone = player.completedNewsIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectArticle(item.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-[#17253D] border-sky-400'
                    : 'bg-[#131D31] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-semibold inline-flex items-center gap-1 ${
                      item.verificationType === 'verified' ? 'text-emerald-300' : 'text-purple-300'
                    }`}
                  >
                    {item.verificationType === 'verified' ? (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Noticia actual verificada</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Escenario ficticio de juego</span>
                      </>
                    )}
                  </span>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-400">
                  {item.category} · {item.date} · {item.source}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active reading + 3 challenges */}
        {selected && (
          <div className="lg:col-span-7 bg-[#131D31] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span
                  className={`font-semibold ${
                    selected.verificationType === 'verified' ? 'text-emerald-300' : 'text-purple-300'
                  }`}
                >
                  {selected.verificationType === 'verified'
                    ? 'Hecho verificado'
                    : 'Simulación ficticia educativa'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selected.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.source}</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-white">{selected.title}</h2>

              {selected.imageUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-800 h-48">
                  <GameImage
                    src={selected.imageUrl}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={selected.title}
                  />
                </div>
              )}

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{selected.summary}</p>

              {selected.linkUrl && (
                <p className="text-xs text-sky-300 inline-flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Referencia externa: {selected.linkUrl}</span>
                </p>
              )}
            </div>

            {/* 3 Challenges */}
            <form onSubmit={handleSubmitImpact} className="pt-6 border-t border-slate-800 space-y-6">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Newspaper className="w-4 h-4 text-sky-400" />
                <span>Resuelve los tres desafíos de análisis</span>
              </div>

              {/* Challenge 1 */}
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-white">1. {selected.challenge.mainTopicQuestion}</p>
                {selected.challenge.mainTopicOptions.map((opt, idx) => {
                  const picked = step1Choice === idx;
                  const isCorrect = idx === selected.challenge.mainTopicCorrectIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setStep1Choice(idx);
                        if (isCorrect) soundEngine.playCorrect();
                        else soundEngine.playWrong();
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm cursor-pointer ${
                        step1Choice !== null && isCorrect
                          ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                          : picked && !isCorrect
                            ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                            : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-sky-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
                {step1Choice !== null && (
                  <p className="text-xs text-sky-200">{selected.challenge.mainTopicExplanation}</p>
                )}
              </div>

              {/* Challenge 2 */}
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-white">2. {selected.challenge.knowledgeQuestion}</p>
                {selected.challenge.knowledgeOptions.map((opt, idx) => {
                  const picked = step2Choice === idx;
                  const isCorrect = idx === selected.challenge.knowledgeCorrectIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setStep2Choice(idx);
                        if (isCorrect) soundEngine.playCorrect();
                        else soundEngine.playWrong();
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm cursor-pointer ${
                        step2Choice !== null && isCorrect
                          ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                          : picked && !isCorrect
                            ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                            : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-sky-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
                {step2Choice !== null && (
                  <p className="text-xs text-sky-200">{selected.challenge.knowledgeExplanation}</p>
                )}
              </div>

              {/* Challenge 3 */}
              <div className="space-y-2">
                <label htmlFor="impact-input" className="block text-sm font-semibold text-white">
                  3. {selected.challenge.impactPrompt}
                </label>
                <textarea
                  id="impact-input"
                  rows={3}
                  value={impactAnswer}
                  onChange={(e) => setImpactAnswer(e.target.value)}
                  placeholder="Escribe tu reflexión sobre el impacto social, ambiental o productivo..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              {impactSubmitted || alreadyDone ? (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-sm text-emerald-200">
                  ¡Análisis completado! Ganaste +90 puntos, +30 monedas y reconocimiento de Analista del Mañana.
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={step1Choice === null || step2Choice === null || impactAnswer.trim().length < 10}
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-45 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  Enviar análisis y ganar recompensa
                </button>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
