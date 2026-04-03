import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { useChessGame } from '../hooks/useChessGame';

interface GameControlsProps {
  onNewGame: () => void;
  onLoadGame?: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({ onNewGame, onLoadGame }) => {
  const { saveGame } = useGameStore();
  const { resignGame } = useChessGame();
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [gameName, setGameName] = useState('');

  const handleSaveGame = () => {
    if (gameName.trim()) {
      saveGame(gameName);
      setGameName('');
      setShowSaveDialog(false);
      alert('Game saved!');
    }
  };

  const handleNewGame = () => {
    if (confirm('Start a new game?')) {
      onNewGame();
    }
  };

  const handleResign = () => {
    if (confirm('Resign the game?')) {
      resignGame();
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-6 mb-4 mt-2">
      <div className="flex flex-wrap justify-center gap-6 w-full animate-fadeIn">
        <button
          onClick={handleNewGame}
          className="glass-btn-3d px-8 py-4 text-xl font-extrabold rounded-full shadow-3d transition-all duration-200 border-2 border-orange-400 bg-gradient-to-br from-orange-400/90 to-orange-600/90 text-white hover:from-orange-300 hover:to-orange-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-400 mx-2 my-1"
        >
          ⚡ New Game
        </button>
        <button
          onClick={() => setShowSaveDialog(true)}
          className="glass-btn-3d px-8 py-4 text-xl font-extrabold rounded-full shadow-3d transition-all duration-200 border-2 border-green-400 bg-gradient-to-br from-green-400/90 to-green-600/90 text-white hover:from-green-300 hover:to-green-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 mx-2 my-1"
        >
          💾 Save Game
        </button>
        {onLoadGame && (
          <button
            onClick={onLoadGame}
            className="glass-btn-3d px-8 py-4 text-xl font-extrabold rounded-full shadow-3d transition-all duration-200 border-2 border-purple-400 bg-gradient-to-br from-purple-400/90 to-purple-600/90 text-white hover:from-purple-300 hover:to-purple-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 mx-2 my-1"
          >
            📂 Load Game
          </button>
        )}
        <button
          onClick={handleResign}
          className="glass-btn-3d px-8 py-4 text-xl font-extrabold rounded-full shadow-3d transition-all duration-200 border-2 border-red-400 bg-gradient-to-br from-red-400/90 to-red-600/90 text-white hover:from-red-300 hover:to-red-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 mx-2 my-1"
        >
          🏳️ Resign
        </button>
      </div>
      {/* Game Info Card */}
      <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 mt-2">
        <div className="space-y-2 text-gray-300">
          <div className="flex justify-between items-center">
            <span className="text-sm">Mode:</span>
            <span className="font-semibold text-cyan-400">👥 Local Multiplayer</span>
          </div>
        </div>
      </div>
      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl p-6 max-w-sm w-full border border-slate-700 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">Save Game</h3>
            <input
              type="text"
              value={gameName}
              onChange={(e) => setGameName(e.target.value)}
              placeholder="Enter game name"
              className="w-full px-4 py-2 bg-slate-700 text-white placeholder-gray-400 border border-slate-600 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={handleSaveGame}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-400 hover:to-green-500 transition font-semibold"
              >
                Save
              </button>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
