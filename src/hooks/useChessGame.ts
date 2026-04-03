import { useEffect, useState } from 'react';
import { Chess } from 'chess.js';
import { useGameStore } from '../store/gameStore';
import type { GameState } from '../types';

export const useChessGame = () => {
  const [chess] = useState(() => new Chess());
  const { gameState, updateGameState, gameMode, playerColor } =
    useGameStore();

  const loadPosition = (fen: string) => {
    chess.load(fen);
  };

  const makeMove = (from: string, to: string): boolean => {
    try {
      const move = chess.move({ from, to, promotion: 'q' });

      if (move) {
        updateGameState({
          fen: chess.fen(),
          history: chess.moves({ verbose: true }).map((m) => `${m.from}${m.to}`),
          isWhiteTurn: chess.turn() === 'w',
          gameStatus: getGameStatus(),
          lastMove: { from, to },
        });
        return true;
      }
      return false;
    } catch (e) {
      console.error('Invalid move:', e);
      return false;
    }
  };

  const getGameStatus = (): GameState['gameStatus'] => {
    if (chess.isCheckmate()) return 'checkmate';
    if (chess.isStalemate()) return 'stalemate';
    if (chess.isDraw()) return 'draw';
    return 'active';
  };

  const getValidMoves = (square?: string): string[] => {
    if (square) {
      return chess.moves({ square: square as any, verbose: true }).map((m: any) => m.to);
    }
    return chess.moves({ verbose: true }).map((m: any) => m.to);
  };

  const isPlayerTurn = (): boolean => {
    if (gameMode === 'local') return true;
    return gameState.isWhiteTurn === (playerColor === 'white');
  };

  const resignGame = () => {
    updateGameState({
      ...gameState,
      gameStatus: 'resigned',
    });
  };

  useEffect(() => {
    loadPosition(gameState.fen);
  }, [gameState.fen]);

  return {
    chess,
    makeMove,
    getValidMoves,
    isPlayerTurn,
    resignGame,
    gameStatus: gameState.gameStatus,
    fen: gameState.fen,
  };
};
