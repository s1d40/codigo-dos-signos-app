import React from 'react';
import { Shield, Droplet } from 'lucide-react';

interface HeroProps {
  health: number;
  mana: number;
  maxMana: number;
  isPlayer: boolean;
  name: string;
  onClick?: () => void;
  isTargetable?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ health, mana, maxMana, isPlayer, name, onClick, isTargetable }) => {
  return (
    <div
      className={`
        flex items-center gap-6 px-8 py-4 bg-surface/80 rounded-2xl border-2 transition-all
        ${isPlayer ? 'border-primary' : 'border-red-600'}
        ${isTargetable ? 'cursor-pointer hover:ring-4 hover:ring-red-500 scale-105' : ''}
      `}
      onClick={onClick}
    >
      {/* Avatar / Portrait placeholder */}
      <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 shadow-lg ${isPlayer ? 'bg-primary/20 border-primary' : 'bg-red-900/20 border-red-600'}`}>
        <span className="text-xl font-bold">{name[0]}</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-xl font-bold tracking-wider">{name}</div>

        <div className="flex items-center gap-4">
          {/* Health */}
          <div className="flex items-center gap-1 text-red-500 font-bold text-lg bg-red-950/50 px-3 py-1 rounded-full border border-red-900/50">
            <Shield size={20} className="fill-red-500" />
            {health}
          </div>

          {/* Mana Crystals */}
          <div className="flex items-center gap-1 text-blue-400 font-bold bg-blue-950/50 px-3 py-1 rounded-full border border-blue-900/50">
            <Droplet size={18} className="fill-blue-400" />
            <span>{mana} / {maxMana}</span>
          </div>
        </div>
      </div>
    </div>
  );
};