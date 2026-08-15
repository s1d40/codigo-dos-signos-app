import React from 'react';
import type { CardData } from '../types/game';

interface CardProps {
  card: CardData;
  onClick?: () => void;
  selected?: boolean;
  playable?: boolean;
  inHand?: boolean;
}

const typeColors: Record<string, string> = {
  'Zodiac': 'bg-primary/20 border-primary',
  'Egyptian Tarot': 'bg-accent/20 border-accent',
  'Gypsy Tarot': 'bg-secondary/20 border-secondary',
  'Angel Tarot': 'bg-blue-500/20 border-blue-500',
  'Mythical': 'bg-red-500/20 border-red-500',
};

export const Card: React.FC<CardProps> = ({ card, onClick, selected, playable, inHand }) => {
  const typeStyle = typeColors[card.type] || 'bg-surface border-gray-600';

  return (
    <div
      onClick={onClick}
      className={`
        relative w-32 h-48 rounded-xl border-2 overflow-hidden flex flex-col p-2 transition-all duration-200 cursor-pointer
        ${typeStyle}
        ${selected ? 'ring-4 ring-white scale-105 z-10' : ''}
        ${playable ? 'hover:-translate-y-4 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]' : ''}
        ${inHand ? 'shadow-lg hover:z-20' : ''}
        bg-surface
      `}
      style={{
        marginRight: inHand ? '-1rem' : '0' // Overlap cards in hand
      }}
    >
      {/* Cost */}
      <div className="absolute top-1 left-1 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
        {card.cost}
      </div>

      {/* Title */}
      <div className="text-center text-sm font-bold text-white mt-4 leading-tight">
        {card.name}
      </div>

      {/* Type Badge */}
      <div className="text-[10px] text-center text-gray-300 mt-1 uppercase tracking-wider">
        {card.type}
      </div>

      {/* Description */}
      <div className="flex-grow mt-2 text-[10px] text-gray-300 italic text-center leading-tight">
        {card.description}
      </div>

      {/* Stats */}
      <div className="absolute bottom-1 w-[calc(100%-16px)] flex justify-between px-1">
        <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-black font-bold text-sm shadow-md">
          {card.attack}
        </div>
        <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
          {card.health}
        </div>
      </div>
    </div>
  );
};