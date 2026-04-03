export interface GameState {
  fen: string;
  history: string[];
  isWhiteTurn: boolean;
  gameStatus: 'active' | 'checkmate' | 'stalemate' | 'draw' | 'resigned';
  lastMove?: {
    from: string;
    to: string;
  };
}

export interface GameSave {
  id: string;
  name: string;
  timestamp: number;
  gameState: GameState;
  difficulty: DifficultyLevel;
  whitePlayer: string;
  blackPlayer: string;
  gameMode: 'ai' | 'local';
}

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export const DIFFICULTY_CONFIG: Record<DifficultyLevel, { depth: number; elo: number }> = {
  beginner: { depth: 1, elo: 800 },
  intermediate: { depth: 4, elo: 1600 },
  advanced: { depth: 8, elo: 2400 },
  expert: { depth: 20, elo: 3200 },
};

export interface StockfishMessage {
  type: 'bestmove' | 'info';
  bestmove?: string;
  ponder?: string;
  depth?: number;
  score?: number;
}
