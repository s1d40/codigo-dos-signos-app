import React from 'react';
import type { CardData } from '../types/game';
import { Card } from './Card';

interface HandProps {
  cards: CardData[];
  onCardClick?: (cardId: string) => void;
  selectedCardId?: string | null;
  mana?: number;
  isPlayer: boolean;
}

export const Hand: React.FC<HandProps> = ({ cards, onCardClick, selectedCardId, mana, isPlayer }) => {
  return (
    <div className="flex justify-center items-end h-48 w-full max-w-4xl mx-auto overflow-visible px-8 py-4">
      {cards.map((card, index) => (
        <div key={`${card.id}-${index}`} className="relative transition-transform duration-300">
          <Card
            card={card}
            onClick={() => onCardClick?.(card.id)}
            selected={selectedCardId === card.id}
            playable={isPlayer && mana !== undefined && mana >= card.cost}
            inHand={true}
          />
        </div>
      ))}
    </div>
  );
};