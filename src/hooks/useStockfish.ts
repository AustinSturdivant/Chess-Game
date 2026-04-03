import { useCallback, useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { getAIMove } from '../services/stockfishService';

export const useStockfish = () => {
  const [isThinking, setIsThinking] = useState(false);
  const [lastMove, setLastMove] = useState<string | null>(null);
  const { gameState, difficulty, gameMode, playerColor } = useGameStore();

  const requestMove = useCallback(async (fen: string): Promise<string | null> => {
    if (gameMode === 'local') return null;
    if (gameState.gameStatus !== 'active') return null;

    const isAITurn =
      (playerColor === 'white' && !gameState.isWhiteTurn) ||
      (playerColor === 'black' && gameState.isWhiteTurn);

    if (!isAITurn) return null;

    setIsThinking(true);
    try {
      const move = await getAIMove(fen, difficulty);
      if (move) {
        setLastMove(move);
      }
      return move;
    } catch (e) {
      console.error('Stockfish error:', e);
      return null;
    } finally {
      setIsThinking(false);
    }
  }, [gameMode, gameState.gameStatus, gameState.isWhiteTurn, difficulty, playerColor]);

  useEffect(() => {
    // Auto-play AI move if it's AI's turn
    if (gameMode === 'ai' && !isThinking && gameState.gameStatus === 'active') {
      const isAITurn =
        (playerColor === 'white' && !gameState.isWhiteTurn) ||
        (playerColor === 'black' && gameState.isWhiteTurn);

      if (isAITurn) {
        const timer = setTimeout(() => {
          requestMove(gameState.fen);
        }, 500); // Small delay for better UX

        return () => clearTimeout(timer);
      }
    }
  }, [gameState.fen, gameState.isWhiteTurn, gameState.gameStatus, gameMode, playerColor, isThinking, requestMove]);

  return {
    isThinking,
    lastMove,
    requestMove,
  };
};
