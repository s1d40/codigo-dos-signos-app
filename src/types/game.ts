export type CardType = 'Zodiac' | 'Egyptian Tarot' | 'Gypsy Tarot' | 'Angel Tarot' | 'Mythical';

export interface CardData {
  id: string;
  name: string;
  type: CardType;
  cost: number;
  attack: number;
  health: number;
  description: string;
  imageUrl?: string; // Optional image URL if we want to add later
}

export interface PlayerState {
  health: number;
  mana: number;
  maxMana: number;
  deck: CardData[];
  hand: CardData[];
  board: CardData[];
}

export interface GameState {
  player: PlayerState;
  enemy: PlayerState;
  turn: 'player' | 'enemy';
  turnCount: number;

  // Actions
  drawCard: (playerOrEnemy: 'player' | 'enemy') => void;
  playCard: (cardId: string, playerOrEnemy: 'player' | 'enemy') => void;
  attackCard: (attackerId: string, targetId: string) => void;
  attackHero: (attackerId: string) => void;
  endTurn: () => void;
  startGame: () => void;
}