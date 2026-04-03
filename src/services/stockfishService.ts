import { Chess } from 'chess.js';
import type { DifficultyLevel } from '../types';
import { DIFFICULTY_CONFIG } from '../types';

// Piece values in centipawns
const PIECE_VALUES: Record<string, number> = {
  p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000,
};

// Piece-square tables (from white's perspective)
const PAWN_TABLE = [
   0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
   5,  5, 10, 25, 25, 10,  5,  5,
   0,  0,  0, 20, 20,  0,  0,  0,
   5, -5,-10,  0,  0,-10, -5,  5,
   5, 10, 10,-20,-20, 10, 10,  5,
   0,  0,  0,  0,  0,  0,  0,  0,
];

const KNIGHT_TABLE = [
  -50,-40,-30,-30,-30,-30,-40,-50,
  -40,-20,  0,  0,  0,  0,-20,-40,
  -30,  0, 10, 15, 15, 10,  0,-30,
  -30,  5, 15, 20, 20, 15,  5,-30,
  -30,  0, 15, 20, 20, 15,  0,-30,
  -30,  5, 10, 15, 15, 10,  5,-30,
  -40,-20,  0,  5,  5,  0,-20,-40,
  -50,-40,-30,-30,-30,-30,-40,-50,
];

const BISHOP_TABLE = [
  -20,-10,-10,-10,-10,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5, 10, 10,  5,  0,-10,
  -10,  5,  5, 10, 10,  5,  5,-10,
  -10,  0, 10, 10, 10, 10,  0,-10,
  -10, 10, 10, 10, 10, 10, 10,-10,
  -10,  5,  0,  0,  0,  0,  5,-10,
  -20,-10,-10,-10,-10,-10,-10,-20,
];

const ROOK_TABLE = [
   0,  0,  0,  0,  0,  0,  0,  0,
   5, 10, 10, 10, 10, 10, 10,  5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
   0,  0,  0,  5,  5,  0,  0,  0,
];

const QUEEN_TABLE = [
  -20,-10,-10, -5, -5,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5,  5,  5,  5,  0,-10,
   -5,  0,  5,  5,  5,  5,  0, -5,
    0,  0,  5,  5,  5,  5,  0, -5,
  -10,  5,  5,  5,  5,  5,  0,-10,
  -10,  0,  5,  0,  0,  0,  0,-10,
  -20,-10,-10, -5, -5,-10,-10,-20,
];

const KING_MIDDLEGAME_TABLE = [
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -20,-30,-30,-40,-40,-30,-30,-20,
  -10,-20,-20,-20,-20,-20,-20,-10,
   20, 20,  0,  0,  0,  0, 20, 20,
   20, 30, 10,  0,  0, 10, 30, 20,
];

const TABLES: Record<string, number[]> = {
  p: PAWN_TABLE, n: KNIGHT_TABLE, b: BISHOP_TABLE,
  r: ROOK_TABLE, q: QUEEN_TABLE, k: KING_MIDDLEGAME_TABLE,
};

function getSquareIndex(square: string, isBlack: boolean): number {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0);
  const rank = 8 - parseInt(square[1]);
  const idx = rank * 8 + file;
  return isBlack ? (7 - rank) * 8 + file : idx;
}

function evaluateBoard(chess: Chess): number {
  let score = 0;
  const board = chess.board();

  for (let rank = 0; rank < 8; rank++) {
    for (let file = 0; file < 8; file++) {
      const piece = board[rank][file];
      if (!piece) continue;

      const isWhite = piece.color === 'w';
      const type = piece.type;
      const value = PIECE_VALUES[type] ?? 0;
      const square = piece.square;
      const tableIdx = getSquareIndex(square, !isWhite);
      const positionalBonus = TABLES[type]?.[tableIdx] ?? 0;
      const total = value + positionalBonus;

      score += isWhite ? total : -total;
    }
  }

  return score;
}

function minimax(
  chess: Chess,
  depth: number,
  alpha: number,
  beta: number,
  isMaximising: boolean
): number {
  if (depth === 0 || chess.isGameOver()) {
    if (chess.isCheckmate()) return isMaximising ? -99999 : 99999;
    if (chess.isDraw() || chess.isStalemate()) return 0;
    return evaluateBoard(chess);
  }

  const moves = chess.moves({ verbose: true });

  if (isMaximising) {
    let best = -Infinity;
    for (const move of moves) {
      chess.move(move);
      best = Math.max(best, minimax(chess, depth - 1, alpha, beta, false));
      chess.undo();
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      chess.move(move);
      best = Math.min(best, minimax(chess, depth - 1, alpha, beta, true));
      chess.undo();
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

export const getAIMove = (fen: string, difficulty: DifficultyLevel): Promise<string | null> => {
  return new Promise((resolve) => {
    // Use setTimeout to keep UI responsive
    setTimeout(() => {
      try {
        const chess = new Chess(fen);
        const config = DIFFICULTY_CONFIG[difficulty];
        const depth = config.depth;
        const isWhiteTurn = chess.turn() === 'w';
        const moves = chess.moves({ verbose: true });

        if (moves.length === 0) {
          resolve(null);
          return;
        }

        // Add randomness for beginner/intermediate to feel more human
        if (difficulty === 'beginner' && Math.random() < 0.4) {
          const randomMove = moves[Math.floor(Math.random() * moves.length)];
          resolve(`${randomMove.from}${randomMove.to}`);
          return;
        }

        let bestMove = moves[0];
        let bestScore = isWhiteTurn ? -Infinity : Infinity;

        // Shuffle moves for variety
        const shuffled = [...moves].sort(() => Math.random() - 0.5);

        for (const move of shuffled) {
          chess.move(move);
          const score = minimax(chess, depth - 1, -Infinity, Infinity, !isWhiteTurn);
          chess.undo();

          if (isWhiteTurn ? score > bestScore : score < bestScore) {
            bestScore = score;
            bestMove = move;
          }
        }

        resolve(`${bestMove.from}${bestMove.to}`);
      } catch (e) {
        console.error('AI engine error:', e);
        resolve(null);
      }
    }, 0);
  });
};

