import { create } from 'zustand';
import type { GameState } from '../types/game';
import { getRandomDeck } from '../data/deck';

const INITIAL_HEALTH = 30;
const INITIAL_DECK_SIZE = 30;
const MAX_MANA = 10;
const MAX_BOARD_SIZE = 7;
const MAX_HAND_SIZE = 10;

export const useGameStore = create<GameState>((set, get) => ({
  player: {
    health: INITIAL_HEALTH,
    mana: 1,
    maxMana: 1,
    deck: [],
    hand: [],
    board: [],
  },
  enemy: {
    health: INITIAL_HEALTH,
    mana: 1,
    maxMana: 1,
    deck: [],
    hand: [],
    board: [],
  },
  turn: 'player',
  turnCount: 1,

  startGame: () => {
    const playerDeck = getRandomDeck(INITIAL_DECK_SIZE);
    const enemyDeck = getRandomDeck(INITIAL_DECK_SIZE);

    // Draw initial hands (3 cards each)
    const playerHand = playerDeck.splice(0, 3);
    const enemyHand = enemyDeck.splice(0, 3);

    set({
      player: {
        health: INITIAL_HEALTH,
        mana: 1,
        maxMana: 1,
        deck: playerDeck,
        hand: playerHand,
        board: [],
      },
      enemy: {
        health: INITIAL_HEALTH,
        mana: 1,
        maxMana: 1,
        deck: enemyDeck,
        hand: enemyHand,
        board: [],
      },
      turn: 'player',
      turnCount: 1,
    });
  },

  drawCard: (playerOrEnemy) => {
    set((state) => {
      const target = state[playerOrEnemy];
      if (target.deck.length === 0) {
        // Fatigue damage could go here, for now just do nothing
        return state;
      }

      const newDeck = [...target.deck];
      const card = newDeck.shift()!;

      if (target.hand.length >= MAX_HAND_SIZE) {
        // Hand full, card is burned
        return {
          [playerOrEnemy]: {
            ...target,
            deck: newDeck,
          }
        };
      }

      return {
        [playerOrEnemy]: {
          ...target,
          deck: newDeck,
          hand: [...target.hand, card],
        }
      };
    });
  },

  playCard: (cardId, playerOrEnemy) => {
    set((state) => {
      const target = state[playerOrEnemy];
      const cardIndex = target.hand.findIndex(c => c.id === cardId);

      if (cardIndex === -1) return state; // Card not in hand

      const card = target.hand[cardIndex];

      if (target.mana < card.cost) return state; // Not enough mana
      if (target.board.length >= MAX_BOARD_SIZE) return state; // Board full

      const newHand = [...target.hand];
      newHand.splice(cardIndex, 1);

      return {
        [playerOrEnemy]: {
          ...target,
          mana: target.mana - card.cost,
          hand: newHand,
          board: [...target.board, card],
        }
      };
    });
  },

  attackCard: (attackerId, targetId) => {
    set((state) => {
      const isPlayerTurn = state.turn === 'player';
      const attackerBoard = isPlayerTurn ? state.player.board : state.enemy.board;
      const targetBoard = isPlayerTurn ? state.enemy.board : state.player.board;

      const attackerIndex = attackerBoard.findIndex(c => c.id === attackerId);
      const targetIndex = targetBoard.findIndex(c => c.id === targetId);

      if (attackerIndex === -1 || targetIndex === -1) return state;

      const attacker = { ...attackerBoard[attackerIndex] };
      const target = { ...targetBoard[targetIndex] };

      // Resolve combat
      target.health -= attacker.attack;
      attacker.health -= target.attack;

      const newAttackerBoard = [...attackerBoard];
      if (attacker.health > 0) {
        newAttackerBoard[attackerIndex] = attacker;
      } else {
        newAttackerBoard.splice(attackerIndex, 1);
      }

      const newTargetBoard = [...targetBoard];
      if (target.health > 0) {
        newTargetBoard[targetIndex] = target;
      } else {
        newTargetBoard.splice(targetIndex, 1);
      }

      if (isPlayerTurn) {
        return {
          player: { ...state.player, board: newAttackerBoard },
          enemy: { ...state.enemy, board: newTargetBoard }
        };
      } else {
        return {
          enemy: { ...state.enemy, board: newAttackerBoard },
          player: { ...state.player, board: newTargetBoard }
        };
      }
    });
  },

  attackHero: (attackerId) => {
    set((state) => {
      const isPlayerTurn = state.turn === 'player';
      const attackerBoard = isPlayerTurn ? state.player.board : state.enemy.board;
      const targetHero = isPlayerTurn ? 'enemy' : 'player';

      const attacker = attackerBoard.find(c => c.id === attackerId);
      if (!attacker) return state;

      return {
        [targetHero]: {
          ...state[targetHero],
          health: state[targetHero].health - attacker.attack
        }
      };
    });
  },

  endTurn: () => {
    set((state) => {
      const nextTurn: 'player' | 'enemy' = state.turn === 'player' ? 'enemy' : 'player';
      const newTurnCount = state.turn === 'enemy' ? state.turnCount + 1 : state.turnCount;

      // Update mana for next player
      const targetState = state[nextTurn];
      const newMaxMana = Math.min(
        nextTurn === 'player' ? state.player.maxMana + (state.turn === 'enemy' ? 1 : 0) : state.enemy.maxMana + 1,
        MAX_MANA
      );

      const newState = {
        turn: nextTurn,
        turnCount: newTurnCount,
        [nextTurn]: {
          ...targetState,
          maxMana: newMaxMana,
          mana: newMaxMana,
        }
      };

      return newState;
    });

    // Draw a card for the new turn player
    get().drawCard(get().turn);

    // Simplistic AI for enemy turn
    if (get().turn === 'enemy') {
      setTimeout(() => {
        // AI Logic: Play first affordable card
        const enemyState = get().enemy;
        const playableCard = enemyState.hand.find(c => c.cost <= enemyState.mana);
        if (playableCard && enemyState.board.length < MAX_BOARD_SIZE) {
          get().playCard(playableCard.id, 'enemy');
        }

        // AI Logic: Attack hero with everything
        get().enemy.board.forEach(card => {
            // Very naive AI: Just attack hero
            get().attackHero(card.id);
        });

        setTimeout(() => {
          get().endTurn();
        }, 1500);
      }, 1000);
    }
  }
}));