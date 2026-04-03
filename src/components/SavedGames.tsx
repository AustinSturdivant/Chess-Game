import React from 'react';
import { useGameStore } from '../store/gameStore';
import type { GameSave } from '../types';

interface SavedGamesProps {
  onClose: () => void;
  onGameSelect: (game: GameSave) => void;
}

export const SavedGames: React.FC<SavedGamesProps> = ({ onClose, onGameSelect }) => {
  const { savedGames, deleteGame } = useGameStore();

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto border border-slate-700 shadow-2xl">
        <div className="sticky top-0 bg-gradient-to-r from-slate-700 to-slate-800 p-6 border-b border-slate-600">
          <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
            📂 Saved Games
          </h2>
        </div>

        <div className="p-6">
          {savedGames.length === 0 ? (
            <p className="text-center text-gray-400">No saved games yet</p>
          ) : (
            <div className="space-y-3">
              {savedGames.map((game) => (
                <div
                  key={game.id}
                  className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition border border-slate-600 hover:border-slate-500"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{game.name}</h3>
                    <p className="text-sm text-gray-400">
                      {game.gameMode === 'ai'
                        ? `🤖 vs AI (${game.difficulty})`
                        : '👥 Local Multiplayer'}
                      {' • '}
                      {formatDate(game.timestamp)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onGameSelect(game)}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-400 hover:to-blue-500 transition font-medium text-sm"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Delete this game?')) {
                          deleteGame(game.id);
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-400 hover:to-red-500 transition font-medium text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
