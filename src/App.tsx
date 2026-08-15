import { useEffect, useState } from 'react';
import { useGameStore } from './store/gameStore';
import { Hero } from './components/Hero';
import { Board } from './components/Board';
import { Hand } from './components/Hand';

function App() {
  const {
    player,
    enemy,
    turn,
    startGame,
    playCard,
    attackCard,
    attackHero,
    endTurn
  } = useGameStore();

  const [selectedHandCard, setSelectedHandCard] = useState<string | null>(null);
  const [selectedBoardAttacker, setSelectedBoardAttacker] = useState<string | null>(null);

  useEffect(() => {
    startGame();
  }, [startGame]);

  const handlePlayerHandClick = (cardId: string) => {
    if (turn !== 'player') return;

    // Play the card immediately if enough mana, instead of just selecting
    playCard(cardId, 'player');
    setSelectedHandCard(null);
  };

  const handlePlayerBoardClick = (cardId: string) => {
    if (turn !== 'player') return;

    if (selectedBoardAttacker === cardId) {
      setSelectedBoardAttacker(null); // Deselect
    } else {
      setSelectedBoardAttacker(cardId);
    }
  };

  const handleEnemyBoardClick = (cardId: string) => {
    if (turn !== 'player' || !selectedBoardAttacker) return;

    attackCard(selectedBoardAttacker, cardId);
    setSelectedBoardAttacker(null);
  };

  const handleEnemyHeroClick = () => {
    if (turn !== 'player' || !selectedBoardAttacker) return;

    attackHero(selectedBoardAttacker);
    setSelectedBoardAttacker(null);
  };

  const isGameOver = player.health <= 0 || enemy.health <= 0;

  if (isGameOver) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-white">
        <h1 className="text-6xl font-bold mb-8 text-primary">
          {player.health <= 0 ? 'DEFEAT' : 'VICTORY'}
        </h1>
        <button
          onClick={startGame}
          className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-xl hover:bg-primary/80 transition-colors"
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text flex flex-col overflow-hidden font-sans bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a3a] via-background to-background">

      {/* Turn Indicator & End Turn Button */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col items-center gap-4 z-50">
        <div className={`px-4 py-2 rounded-full font-bold uppercase tracking-widest text-sm border-2 ${
          turn === 'player' ? 'border-primary text-primary bg-primary/10' : 'border-red-500 text-red-500 bg-red-500/10'
        }`}>
          {turn}'s Turn
        </div>
        <button
          onClick={endTurn}
          disabled={turn !== 'player'}
          className="px-6 py-3 bg-primary text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/80 transition-all active:scale-95 shadow-lg border-b-4 border-purple-900"
        >
          End Turn
        </button>
      </div>

      {/* Enemy Area */}
      <div className="flex-none p-4 flex justify-between items-start opacity-80 pointer-events-none">
        <Hero
          health={enemy.health}
          mana={enemy.mana}
          maxMana={enemy.maxMana}
          isPlayer={false}
          name="Cosmic Entity"
          onClick={handleEnemyHeroClick}
          isTargetable={turn === 'player' && !!selectedBoardAttacker}
        />
        <div className="flex gap-2 opacity-50">
          <span className="text-gray-400">Cards in hand: {enemy.hand.length}</span>
          <span className="text-gray-400">Deck: {enemy.deck.length}</span>
        </div>
      </div>

      {/* Battlefield */}
      <Board
        playerBoard={player.board}
        enemyBoard={enemy.board}
        onPlayerCardClick={handlePlayerBoardClick}
        onEnemyCardClick={handleEnemyBoardClick}
        selectedAttackerId={selectedBoardAttacker}
        selectedTargetId={null} // We handle targeting logic in the click handlers directly
        isPlayerTurn={turn === 'player'}
      />

      {/* Player Area */}
      <div className="flex-none flex flex-col items-center">
        <div className="w-full flex justify-between items-end px-4">
          <Hero
            health={player.health}
            mana={player.mana}
            maxMana={player.maxMana}
            isPlayer={true}
            name="Astrologer"
          />
          <div className="flex gap-4 items-center">
             <span className="text-gray-400">Deck: {player.deck.length}</span>
          </div>
        </div>

        {/* Hand */}
        <div className="w-full bg-surface/30 mt-4 border-t border-surface shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          <Hand
            cards={player.hand}
            onCardClick={handlePlayerHandClick}
            selectedCardId={selectedHandCard}
            mana={player.mana}
            isPlayer={true}
          />
        </div>
      </div>

    </div>
  );
}

export default App;