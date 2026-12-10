import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronLeft, SkipForward} from 'lucide-react';
import {GAME_IMAGES} from '../data/assets';
import {CrystalGraphic, GameImage} from './SharedUI';
import {soundEngine} from '../utils/sound';

interface IntroStoryScreenProps {
  onFinish: () => void;
}

const STORY_CHAPTERS = [
  {
    chapter: 'Capítulo 1 de 4 · El equilibrio de IDEATRIX',
    title: 'Tres cristales iluminaban todo el saber',
    text: 'Durante generaciones, el mundo IDEATRIX brilló gracias a tres cristales: el Cristal Azul de la Ciencia, el Cristal Morado de la Investigación y el Cristal Amarillo de la Tecnología.',
    image: GAME_IMAGES.crystalBanner,
    showCrystals: true,
    crystalsActive: true,
  },
  {
    chapter: 'Capítulo 2 de 4 · La tormenta de la duda',
    title: 'La desinformación apagó su energía',
    text: 'Una nube de datos falsos, problemas sin resolver y rutinas sin creatividad cubrió los tres mundos. Sin energía en los cristales, los laboratorios, bibliotecas y ciudades quedaron detenidos.',
    image: GAME_IMAGES.worldResearch,
    showCrystals: true,
    crystalsActive: false,
  },
  {
    chapter: 'Capítulo 3 de 4 · Tu compañero de viaje',
    title: 'IDEX ha encontrado al explorador indicado',
    text: 'El asistente robótico IDEX rastreó el talento y la curiosidad de los aprendices del SENA. Juntos resolverán experimentos, armarán investigaciones y diseñarán tecnologías limpias.',
    image: GAME_IMAGES.idexBot,
    showCrystals: false,
    crystalsActive: true,
  },
  {
    chapter: 'Capítulo 4 de 4 · Comienza la expedición',
    title: 'Explora, descubre, aprende e imagina',
    text: 'Cada misión superada recarga los cristales, suma puntos, monedas y experiencia, y te acerca a convertirte en Guardián de IDEATRIX. ¿Listo para entrar en acción?',
    image: GAME_IMAGES.worldTechnology,
    showCrystals: true,
    crystalsActive: true,
  },
];

export const IntroStoryScreen: React.FC<IntroStoryScreenProps> = ({onFinish}) => {
  const [step, setStep] = useState(0);
  const current = STORY_CHAPTERS[step];
  const isLast = step === STORY_CHAPTERS.length - 1;

  const handleNext = () => {
    soundEngine.playClick();
    if (isLast) {
      soundEngine.playMissionComplete();
      onFinish();
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-8 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="w-full bg-[#131D31] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-6 relative min-h-[260px] md:min-h-[420px] bg-slate-950">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.35}}
                className="w-full h-full"
              >
                <GameImage
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={current.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            {current.showCrystals && (
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-5 bg-slate-950/75 backdrop-blur-sm rounded-xl py-3 px-4 border border-slate-800">
                <CrystalGraphic crystal="blue" active={current.crystalsActive} size="sm" />
                <CrystalGraphic crystal="purple" active={current.crystalsActive} size="sm" />
                <CrystalGraphic crystal="yellow" active={current.crystalsActive} size="sm" />
              </div>
            )}
          </div>

          <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-medium text-sky-300">{current.chapter}</span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onFinish();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Saltar introducción</span>
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.25}}
                >
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance] mb-4">
                    {current.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{current.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {STORY_CHAPTERS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Ir al capítulo ${i + 1}`}
                    onClick={() => {
                      soundEngine.playClick();
                      setStep(i);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === step ? 'w-7 bg-sky-400' : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex items-center gap-1 px-4 py-2.5 rounded-lg bg-slate-800 text-slate-200 text-sm font-medium hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Anterior</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-sm font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isLast ? 'Crear perfil de explorador' : 'Siguiente'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
