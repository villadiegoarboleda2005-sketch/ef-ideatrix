import React from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Compass, Play} from 'lucide-react';
import {PlayerProfile} from '../types/game';
import {GAME_IMAGES} from '../data/assets';
import {CrystalGraphic, GameImage} from './SharedUI';
import {soundEngine} from '../utils/sound';

interface WelcomeScreenProps {
  existingPlayer: PlayerProfile | null;
  onStartNew: () => void;
  onContinue: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  existingPlayer,
  onStartNew,
  onContinue,
}) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-10 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: IDEATRIX Brand + Story Hook + Primary CTA */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35}}
          className="lg:col-span-6 flex flex-col justify-between bg-[#131D31] border border-slate-800 rounded-2xl p-8 sm:p-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
                <polygon points="20,2 37,12 37,28 20,38 3,28 3,12" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <polygon points="20,8 30,20 20,32 10,20" fill="#38BDF8" opacity="0.85" />
                <polygon points="20,12 26,20 20,28 14,20" fill="#FBBF24" />
              </svg>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight text-white">IDEATRIX</p>
                <p className="text-xs text-slate-400">Aventura educativa SENA · Ciencia, Investigación y Tecnología</p>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight [text-wrap:balance] mb-4">
              Explora, descubre, aprende e imagina
            </h1>

            <p className="text-base text-slate-300 leading-relaxed mb-8">
              Tres cristales sostienen el equilibrio del conocimiento. Recorre laboratorios orbitales, islas de
              investigación y ciudades sostenibles junto a IDEX para devolverles su energía.
            </p>

            {/* Crystal Legend: Unboxed clean metadata */}
            <div className="grid grid-cols-3 gap-4 border-t border-b border-slate-800 py-5 mb-8">
              <div className="flex flex-col items-center text-center gap-2">
                <CrystalGraphic crystal="blue" active size="sm" />
                <span className="text-xs font-semibold text-sky-300">Cristal Azul</span>
                <span className="text-xs text-slate-400">Ciencia</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <CrystalGraphic crystal="purple" active size="sm" />
                <span className="text-xs font-semibold text-purple-300">Cristal Morado</span>
                <span className="text-xs text-slate-400">Investigación</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <CrystalGraphic crystal="yellow" active size="sm" />
                <span className="text-xs font-semibold text-amber-300">Cristal Amarillo</span>
                <span className="text-xs text-slate-400">Tecnología</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              {existingPlayer ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onContinue();
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm sm:text-base hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Continuar como {existingPlayer.name}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartNew();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 text-slate-100 font-medium text-sm hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Nueva historia</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onStartNew();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-base hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Iniciar aventura</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs text-slate-400">IDEATRIX: el conocimiento es tu mayor poder.</p>
          </div>
        </motion.div>

        {/* Right column: Key visual artwork */}
        <motion.div
          initial={{opacity: 0, scale: 0.98}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.4}}
          className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-800 min-h-[340px]"
        >
          <GameImage
            src={GAME_IMAGES.crystalBanner}
            alt="Los tres cristales del conocimiento de IDEATRIX"
            className="w-full h-full object-cover"
            fallbackTitle="Los Tres Cristales de IDEATRIX"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/30 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
            <p className="text-xs font-medium text-sky-300 mb-1">
              14 misiones interactivas · 3 mundos · Batalla por equipos
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-white">
              Restaura el equilibrio explorando con tu grupo o en solitario
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
