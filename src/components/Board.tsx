import React from 'react';
import type { CardData } from '../types/game';
import { Card } from './Card';

interface BoardProps {
  playerBoard: CardData[];
  enemyBoard: CardData[];
  onPlayerCardClick?: (cardId: string) => void;
  onEnemyCardClick?: (cardId: string) => void;
  selectedAttackerId?: string | null;
  selectedTargetId?: string | null;
  isPlayerTurn: boolean;
}

export const Board: React.FC<BoardProps> = ({
  playerBoard,
  enemyBoard,
  onPlayerCardClick,
  onEnemyCardClick,
  selectedAttackerId,
  selectedTargetId,
  isPlayerTurn
}) => {
  return (
    <div className="flex-1 w-full max-w-5xl mx-auto flex flex-col justify-center gap-8 relative py-8">

      {/* Divider */}
      <div className="absolute top-1/2 left-0 w-full h-1 bg-surface/50 -translate-y-1/2 pointer-events-none rounded-full" />

      {/* Enemy Board */}
      <div className="flex justify-center gap-4 min-h-[200px] items-center z-10">
        {enemyBoard.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => onEnemyCardClick?.(card.id)}
            selected={selectedTargetId === card.id}
            playable={isPlayerTurn && !!selectedAttackerId} // Highlight as valid target if attacker selected
          />
        ))}
      </div>

      {/* Player Board */}
      <div className="flex justify-center gap-4 min-h-[200px] items-center z-10">
        {playerBoard.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => onPlayerCardClick?.(card.id)}
            selected={selectedAttackerId === card.id}
            playable={isPlayerTurn} // Highlight player cards they can click to attack
          />
        ))}
      </div>
    </div>
  );
};