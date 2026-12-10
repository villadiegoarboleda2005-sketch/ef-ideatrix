import React, {useState} from 'react';
import {Compass, Sparkles} from 'lucide-react';
import {AvatarStyle, CrystalId} from '../types/game';
import {GAME_IMAGES} from '../data/assets';

interface GameImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const GameImage: React.FC<GameImageProps> = ({src, alt, className = '', fallbackTitle}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-slate-300 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 text-sky-400 mb-2" />
        <span className="text-xs font-medium text-center text-slate-300">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const CrystalGraphic: React.FC<{
  crystal: CrystalId;
  active: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({crystal, active, size = 'md'}) => {
  const palette = {
    blue: {
      fill: active ? '#38BDF8' : '#334155',
      glow: active ? '#0EA5E9' : '#1E293B',
      facet: active ? '#BAE6FD' : '#475569',
      label: 'Cristal Azul · Ciencia',
    },
    purple: {
      fill: active ? '#A855F7' : '#334155',
      glow: active ? '#9333EA' : '#1E293B',
      facet: active ? '#E9D5FF' : '#475569',
      label: 'Cristal Morado · Investigación',
    },
    yellow: {
      fill: active ? '#FBBF24' : '#334155',
      glow: active ? '#F59E0B' : '#1E293B',
      facet: active ? '#FEF08A' : '#475569',
      label: 'Cristal Amarillo · Tecnología',
    },
  }[crystal];

  const dimensions =
    size === 'sm' ? 'w-8 h-10' : size === 'lg' ? 'w-20 h-24' : 'w-12 h-14';

  return (
    <div className="inline-flex flex-col items-center shrink-0" title={palette.label}>
      <svg
        viewBox="0 0 64 80"
        className={`${dimensions} transition-transform duration-300 ${active ? 'scale-105' : 'opacity-50'}`}
        aria-label={palette.label}
      >
        <defs>
          <linearGradient id={`grad-${crystal}-${size}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.facet} />
            <stop offset="55%" stopColor={palette.fill} />
            <stop offset="100%" stopColor={palette.glow} />
          </linearGradient>
        </defs>
        <polygon
          points="32,4 56,26 48,66 32,76 16,66 8,26"
          fill={`url(#grad-${crystal}-${size})`}
          stroke={active ? '#F8FAFC' : '#64748B'}
          strokeWidth="1.5"
        />
        <polygon points="32,4 56,26 32,38 8,26" fill={palette.facet} opacity="0.45" />
        <line x1="32" y1="4" x2="32" y2="76" stroke="#FFFFFF" strokeOpacity={active ? '0.45' : '0.15'} strokeWidth="1" />
        <line x1="8" y1="26" x2="56" y2="26" stroke="#FFFFFF" strokeOpacity={active ? '0.35' : '0.12'} strokeWidth="1" />
      </svg>
    </div>
  );
};

export const ExplorerPortrait: React.FC<{
  avatar: AvatarStyle;
  size?: 'sm' | 'md' | 'lg';
}> = ({avatar, size = 'md'}) => {
  const ringByAvatar: Record<AvatarStyle, string> = {
    explorer: 'border-sky-400/70',
    scientist: 'border-cyan-400/70',
    researcher: 'border-purple-400/70',
    technologist: 'border-amber-400/70',
  };

  const sizeClass =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-24 h-24' : 'w-14 h-14';

  return (
    <div className={`relative rounded-xl overflow-hidden border ${ringByAvatar[avatar]} shrink-0 ${sizeClass}`}>
      <GameImage
        src={GAME_IMAGES.heroAvatar}
        alt={`Avatar ${avatar}`}
        className="w-full h-full object-cover"
        fallbackTitle="Explorador"
      />
      <div
        className="absolute bottom-1 right-1 w-4 h-4 rounded-md bg-slate-950/85 border border-slate-700 flex items-center justify-center"
        aria-hidden="true"
      >
        <Sparkles className="w-2.5 h-2.5 text-amber-400" />
      </div>
    </div>
  );
};
