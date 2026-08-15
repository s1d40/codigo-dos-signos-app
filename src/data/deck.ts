import type { CardData } from '../types/game';

export const DECK: CardData[] = [
  {
    id: 'c1',
    name: 'Aries The Ram',
    type: 'Zodiac',
    cost: 1,
    attack: 2,
    health: 1,
    description: 'A fiery start. Charges into battle.',
  },
  {
    id: 'c2',
    name: 'Taurus The Bull',
    type: 'Zodiac',
    cost: 2,
    attack: 2,
    health: 3,
    description: 'Stubborn and strong. Holds the line.',
  },
  {
    id: 'c3',
    name: 'Gemini Twins',
    type: 'Zodiac',
    cost: 3,
    attack: 3,
    health: 2,
    description: 'Two strikes are better than one.',
  },
  {
    id: 'c4',
    name: 'Anubis',
    type: 'Egyptian Tarot',
    cost: 4,
    attack: 4,
    health: 4,
    description: 'Guide of the underworld. Weighs the heart.',
  },
  {
    id: 'c5',
    name: 'Ra',
    type: 'Egyptian Tarot',
    cost: 5,
    attack: 5,
    health: 3,
    description: 'Sun god. Blinds enemies with radiant light.',
  },
  {
    id: 'c6',
    name: 'Isis',
    type: 'Egyptian Tarot',
    cost: 3,
    attack: 2,
    health: 5,
    description: 'Mother of magic. Protects allies.',
  },
  {
    id: 'c7',
    name: 'The Fool',
    type: 'Gypsy Tarot',
    cost: 1,
    attack: 1,
    health: 1,
    description: 'A new journey begins.',
  },
  {
    id: 'c8',
    name: 'The Magician',
    type: 'Gypsy Tarot',
    cost: 3,
    attack: 3,
    health: 3,
    description: 'As above, so below.',
  },
  {
    id: 'c9',
    name: 'Archangel Michael',
    type: 'Angel Tarot',
    cost: 6,
    attack: 6,
    health: 6,
    description: 'Defender of the light.',
  },
  {
    id: 'c10',
    name: 'Gabriel',
    type: 'Angel Tarot',
    cost: 4,
    attack: 3,
    health: 5,
    description: 'Messenger of God.',
  },
  {
    id: 'c11',
    name: 'Phoenix',
    type: 'Mythical',
    cost: 7,
    attack: 5,
    health: 5,
    description: 'Rises from the ashes.',
  },
  {
    id: 'c12',
    name: 'Dragon',
    type: 'Mythical',
    cost: 8,
    attack: 8,
    health: 8,
    description: 'Ancient and powerful.',
  },
];

// Helper to get a random deck of n cards
export const getRandomDeck = (size: number): CardData[] => {
  const deck = [...DECK, ...DECK, ...DECK]; // Triplicate base deck
  const shuffled = deck.sort(() => 0.5 - Math.random());

  // Assign unique IDs to the generated deck cards
  return shuffled.slice(0, size).map((card, index) => ({
    ...card,
    id: `${card.id}-${index}-${Math.random().toString(36).substring(2, 9)}`
  }));
};