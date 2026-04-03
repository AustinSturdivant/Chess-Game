import React from 'react';
import { useGameStore } from '../store/gameStore';

interface GameMenuProps {
  onStartGame: () => void;
}

export const GameMenu: React.FC<GameMenuProps> = ({ onStartGame }) => {
  const { setGameMode, resetGame } = useGameStore();

  const handleStartLocal = () => {
    setGameMode('local');
    resetGame('intermediate', 'local');
    onStartGame();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-extrabold text-white drop-shadow-lg mb-2">
            ♟️ Chess
          </h1>
          <p className="text-gray-200 text-lg font-medium">Master Your Moves</p>
        </div>

        {/* Main Card */}
        <div className="relative rounded-3xl shadow-2xl p-1 bg-transparent overflow-hidden">
          {/* Animated Gradient Border */}
          <div className="absolute inset-0 z-0 animate-gradient-x bg-[conic-gradient(at_top_left,_var(--tw-gradient-stops))] from-fuchsia-500 via-cyan-400 to-emerald-400 blur-[2px] opacity-80" />
          {/* Glassmorphism Card */}
          <div className="relative z-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8">
            <h2 className="text-2xl font-extrabold text-white mb-6 drop-shadow-lg tracking-wide flex items-center gap-2">
              <span className="inline-block text-3xl">👥</span> Local Multiplayer
            </h2>
            <p className="text-slate-100 text-lg mb-8 font-medium drop-shadow">
              Two players take turns on the same device.
            </p>
            <button
              onClick={handleStartLocal}
              className="w-full py-4 rounded-xl font-extrabold text-lg tracking-wide shadow-xl bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-emerald-400 text-white border-none outline-none transition-all duration-200 hover:from-fuchsia-400 hover:via-cyan-300 hover:to-emerald-300 hover:scale-105 focus:ring-4 focus:ring-cyan-400/40 focus:ring-offset-2 focus:ring-offset-slate-900 relative overflow-hidden"
              style={{ letterSpacing: '0.04em', boxShadow: '0 0 32px 0 rgba(56,189,248,0.25), 0 2px 8px 0 rgba(0,0,0,0.18)' }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span className="text-2xl">♞</span> Start Game
              </span>
              {/* Glow effect */}
              <span className="absolute inset-0 z-0 bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-emerald-400 opacity-40 blur-2xl" />
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-300 text-base font-medium">
          <p>Click above to start playing</p>
        </div>
      </div>
    </div>
  );
};
