import { useEffect, useState } from 'react';
import './App.css';
import { GameMenu } from './components/GameMenu';
import { ChessBoard } from './components/ChessBoard';
import { GameControls } from './components/GameControls';
import { SavedGames } from './components/SavedGames';
import { useGameStore } from './store/gameStore';
import type { GameSave } from './types';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [showSavedGames, setShowSavedGames] = useState(false);
  const { initializeFromStorage, loadGame, gameState } = useGameStore();

  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

  const handleStartGame = () => {
    setGameStarted(true);
  };

  const handleNewGame = () => {
    setGameStarted(false);
  };

  const handleGameSelect = (game: GameSave) => {
    loadGame(game.id);
    setGameStarted(true);
    setShowSavedGames(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {!gameStarted ? (
        <GameMenu onStartGame={handleStartGame} />
      ) : (
        <div className="min-h-screen p-4 py-8 lg:p-8">
          {/* Header */}
          <div className="max-w-7xl mx-auto mb-8">
            <div className="flex justify-between items-center">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                ♟️ Chess Game
              </h1>
            </div>
          </div>

          {/* Main Game Area */}
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            {/* Controls at the top */}
            <div className="flex flex-col items-center w-full">
              <GameControls
                onNewGame={handleNewGame}
                onLoadGame={() => setShowSavedGames(true)}
              />
            </div>
            {/* Chess Board below controls */}
            <div className="flex justify-center w-full">
              <ChessBoard />
            </div>
          </div>

          {/* Game Over Modal */}
          {gameState.gameStatus !== 'active' && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-40 p-4">
              <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl shadow-2xl p-8 max-w-md w-full border border-slate-700">
                <h2 className="text-3xl font-bold text-center mb-6">
                  {gameState.gameStatus === 'checkmate' && (
                    <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                      ♔ Checkmate!
                    </span>
                  )}
                  {gameState.gameStatus === 'stalemate' && (
                    <span className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
                      ⚖️ Stalemate
                    </span>
                  )}
                  {gameState.gameStatus === 'draw' && (
                    <span className="bg-gradient-to-r from-purple-300 to-purple-500 bg-clip-text text-transparent">
                      🤝 Draw
                    </span>
                  )}
                  {gameState.gameStatus === 'resigned' && (
                    <span className="bg-gradient-to-r from-red-300 to-red-500 bg-clip-text text-transparent">
                      🏳️ Game Resigned
                    </span>
                  )}
                </h2>
                <button
                  onClick={handleNewGame}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-500 hover:to-blue-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-blue-500/50"
                >
                  ← Back to Menu
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showSavedGames && (
        <SavedGames
          onClose={() => setShowSavedGames(false)}
          onGameSelect={handleGameSelect}
        />
      )}
    </div>
  );
}

export default App;
