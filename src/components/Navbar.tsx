import React from 'react';
import {PlayerProfile, ScreenId} from '../types/game';
import {soundEngine} from '../utils/sound';

interface NavbarProps {
  currentScreen: ScreenId;
  activePlayer: PlayerProfile | null;
  onNavigate: (screen: ScreenId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({currentScreen, activePlayer, onNavigate}) => {
  const navItems: {id: ScreenId; label: string}[] = [
    {id: 'map', label: 'Mapa'},
    {id: 'news', label: 'Noticias'},
    {id: 'imagination', label: 'Imaginación'},
    {id: 'battle', label: 'Batalla'},
    {id: 'progress', label: 'Progreso'},
  ];

  const handleNav = (id: ScreenId) => {
    soundEngine.playClick();
    if (!activePlayer && id !== 'welcome') {
      onNavigate('profile');
      return;
    }
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav(activePlayer ? 'map' : 'welcome')}
          className="font-display text-xl font-bold tracking-tight text-slate-50 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          IDEATRIX
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive =
              currentScreen === item.id ||
              ((currentScreen === 'world' || currentScreen === 'mission') && item.id === 'map');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-sky-300 border-sky-400'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('profile');
            }}
            className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {activePlayer ? activePlayer.name : 'Elegir jugador'}
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar for small viewports */}
      <nav className="md:hidden border-t border-slate-800/70 px-3 py-2 flex items-center justify-between gap-2 overflow-x-auto">
        {navItems.map((item) => {
          const isActive =
            currentScreen === item.id ||
            ((currentScreen === 'world' || currentScreen === 'mission') && item.id === 'map');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`text-xs font-medium px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'bg-slate-800 text-sky-300' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
