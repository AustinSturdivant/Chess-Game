import { create } from 'zustand';
import type { GameState, GameSave, DifficultyLevel } from '../types';

interface GameStore {
  // Game state
  gameState: GameState;
  difficulty: DifficultyLevel;
  gameMode: 'ai' | 'local';
  playerColor: 'white' | 'black';
  
  // Saved games
  savedGames: GameSave[];
  
  // Actions
  resetGame: (difficulty?: DifficultyLevel, gameMode?: 'ai' | 'local') => void;
  updateGameState: (newState: GameState) => void;
  setDifficulty: (difficulty: DifficultyLevel) => void;
  setGameMode: (mode: 'ai' | 'local', color?: 'white' | 'black') => void;
  
  // Save/Load
  saveGame: (name: string) => void;
  loadGame: (gameId: string) => void;
  deleteGame: (gameId: string) => void;
  
  // Initialize from storage
  initializeFromStorage: () => void;
}

const initialGameState: GameState = {
  fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  history: [],
  isWhiteTurn: true,
  gameStatus: 'active',
};

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: initialGameState,
  difficulty: 'intermediate',
  gameMode: 'ai',
  playerColor: 'white',
  savedGames: [],

  resetGame: (difficulty = 'intermediate', gameMode = 'ai') => {
    set({
      gameState: initialGameState,
      difficulty,
      gameMode,
    });
  },

  updateGameState: (newState: GameState) => {
    set({ gameState: newState });
  },

  setDifficulty: (difficulty: DifficultyLevel) => {
    set({ difficulty });
  },

  setGameMode: (mode: 'ai' | 'local', color: 'white' | 'black' = 'white') => {
    set({ gameMode: mode, playerColor: color });
  },

  saveGame: (name: string) => {
    const { gameState, difficulty, gameMode, playerColor, savedGames } = get();
    const newGame: GameSave = {
      id: `game_${Date.now()}`,
      name,
      timestamp: Date.now(),
      gameState,
      difficulty,
      whitePlayer: gameMode === 'ai' && playerColor === 'black' ? 'Stockfish' : 'Player',
      blackPlayer: gameMode === 'ai' && playerColor === 'white' ? 'Stockfish' : 'Player',
      gameMode,
    };

    const updated = [newGame, ...savedGames];
    set({ savedGames: updated });
    localStorage.setItem('chess_saved_games', JSON.stringify(updated));
  },

  loadGame: (gameId: string) => {
    const { savedGames } = get();
    const game = savedGames.find((g) => g.id === gameId);
    if (game) {
      set({
        gameState: game.gameState,
        difficulty: game.difficulty,
        gameMode: game.gameMode,
      });
    }
  },

  deleteGame: (gameId: string) => {
    const { savedGames } = get();
    const updated = savedGames.filter((g) => g.id !== gameId);
    set({ savedGames: updated });
    localStorage.setItem('chess_saved_games', JSON.stringify(updated));
  },

  initializeFromStorage: () => {
    const saved = localStorage.getItem('chess_saved_games');
    if (saved) {
      try {
        const savedGames = JSON.parse(saved) as GameSave[];
        set({ savedGames });
      } catch (e) {
        console.error('Failed to load saved games:', e);
      }
    }
  },
}));
