import React, { useState } from 'react';
import { useChessGame } from '../hooks/useChessGame';
import { useGameStore } from '../store/gameStore';

interface ChessBoardProps {
  onMove?: (from: string, to: string) => void;
}

const BOARD_RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];
const BOARD_FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

const getPieceSymbol = (piece: string): string => {
  const pieces: Record<string, string> = {
    'K': '♚', 'Q': '♛', 'R': '♜', 'B': '♝', 'N': '♞', 'P': '♟',
    'k': '♖', 'q': '♕', 'r': '♔', 'b': '♗', 'n': '♘', 'p': '♙'
  };
  return pieces[piece] || '';
};


export const ChessBoard: React.FC<ChessBoardProps> = ({ onMove }) => {
  const { makeMove, getValidMoves, isPlayerTurn, fen } = useChessGame();
  const { gameState } = useGameStore();
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [validMoves, setValidMoves] = useState<string[]>([]);

  // Parse FEN to get board position
  const getFenBoard = (): (string | null)[][] => {
    const board: (string | null)[][] = [];
    const fenParts = fen.split(' ');
    const fenBoard = fenParts[0];
    const ranks = fenBoard.split('/');
    for (const rank of ranks) {
      const boardRank: (string | null)[] = [];
      for (const char of rank) {
        if (isNaN(parseInt(char))) {
          boardRank.push(char);
        } else {
          for (let i = 0; i < parseInt(char); i++) {
            boardRank.push(null);
          }
        }
      }
      board.push(boardRank);
    }
    return board;
  };

  const getSquareName = (rank: number, file: number): string => {
    return BOARD_FILES[file] + BOARD_RANKS[rank];
  };

  const handleSquareClick = (rankIdx: number, fileIdx: number) => {
    const square = getSquareName(rankIdx, fileIdx);
    if (!isPlayerTurn()) return;
    if (selectedSquare === null) {
      const moves = getValidMoves(square);
      if (moves.length > 0) {
        setSelectedSquare(square);
        setValidMoves(moves);
      }
    } else if (selectedSquare === square) {
      setSelectedSquare(null);
      setValidMoves([]);
    } else if (validMoves.includes(square)) {
      if (makeMove(selectedSquare, square)) {
        onMove?.(selectedSquare, square);
      }
      setSelectedSquare(null);
      setValidMoves([]);
    } else {
      const moves = getValidMoves(square);
      if (moves.length > 0) {
        setSelectedSquare(square);
        setValidMoves(moves);
      } else {
        setSelectedSquare(null);
        setValidMoves([]);
      }
    }
  };

  const board = getFenBoard();

  const getSquareBg = (rankIdx: number, fileIdx: number, square: string): string => {
    const isLastMove = gameState.lastMove?.from === square || gameState.lastMove?.to === square;
    if (isLastMove) return '#f6f669';
    return (rankIdx + fileIdx) % 2 === 0 ? '#f0d9b5' : '#b58863';
  };

  // Fixed board size for desktop, scale down on mobile
  const BOARD_SIZE = 640; // px
  const SQUARE_SIZE = 80; // px

  return (
    <div className="flex flex-col items-center justify-center gap-4 w-full" style={{ position: 'relative', zIndex: 0 }}>
      {/* Board area background temporarily removed for debugging */}
      <div className="relative flex flex-col items-center justify-center w-full" style={{zIndex: 0}}>
        {/* Background removed */}
        {/* Responsive Board Container */}
        <div
          className="relative mx-auto"
          style={{
            width: 'min(98vw, 100%)',
            maxWidth: `${BOARD_SIZE}px`,
            aspectRatio: '1/1',
            zIndex: 1,
          }}
        >
          {/* Top file labels */}
          <div style={{ display: 'flex', width: BOARD_SIZE, height: 32, margin: '0 auto', marginLeft: 40 }}>
            {BOARD_FILES.map((file) => (
              <div key={file} style={{ width: BOARD_SIZE / 8, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#92400e', fontSize: 18, letterSpacing: 1 }}>{file}</div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'row' }}>
            {/* Left rank labels */}
            <div style={{ display: 'flex', flexDirection: 'column', height: BOARD_SIZE, justifyContent: 'center', marginTop: 0 }}>
              {BOARD_RANKS.map((rank) => (
                <div key={rank} style={{ height: BOARD_SIZE / 8, width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#92400e', fontSize: 18, letterSpacing: 1 }}>{rank}</div>
              ))}
            </div>
            {/* Board squares */}
            <div
              style={{
                border: '8px solid #92400e',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)',
                width: BOARD_SIZE,
                height: BOARD_SIZE,
                background: '#b58863',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {board.map((rank, rankIdx) => (
                <div key={rankIdx} style={{ display: 'flex', width: '100%', height: BOARD_SIZE / 8 }}>
                  {rank.map((piece, fileIdx) => {
                    const square = getSquareName(rankIdx, fileIdx);
                    const isSelected = selectedSquare === square;
                    const isValid = validMoves.includes(square);
                    return (
                      <div
                        key={square}
                        onClick={() => handleSquareClick(rankIdx, fileIdx)}
                        className="relative flex items-center justify-center select-none transition-all duration-100"
                        style={{
                          width: BOARD_SIZE / 8,
                          height: BOARD_SIZE / 8,
                          fontSize: 'clamp(1.2rem, 5vw, 2.8rem)',
                          cursor: isPlayerTurn() ? 'pointer' : 'default',
                          backgroundColor: getSquareBg(rankIdx, fileIdx, square),
                          boxShadow: isSelected
                            ? 'inset 0 0 0 4px #3b82f6'
                            : isValid
                              ? 'inset 0 0 0 4px #4ade80'
                              : undefined,
                        }}
                      >
                        {/* Valid move dot for empty squares */}
                        {isValid && !piece && (
                          <div className="absolute w-6 h-6 rounded-full" style={{ backgroundColor: 'rgba(0,0,0,0.18)' }} />
                        )}
                        {/* Piece */}
                        {piece && (
                          <span style={{ lineHeight: 1, filter: 'drop-shadow(1px 2px 2px rgba(0,0,0,0.4))', color: '#222' }}>
                            {getPieceSymbol(piece)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            {/* Right rank labels (optional, for symmetry) */}
            <div style={{ display: 'flex', flexDirection: 'column', height: BOARD_SIZE, justifyContent: 'center', marginTop: 0, marginLeft: 0 }}>
              {BOARD_RANKS.map((rank) => (
                <div key={rank} style={{ height: BOARD_SIZE / 8, width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#92400e', fontSize: 18, letterSpacing: 1 }}>{rank}</div>
              ))}
            </div>
          </div>
          {/* Bottom file labels */}
          <div style={{ display: 'flex', width: BOARD_SIZE, height: 32, margin: '0 auto', marginLeft: 40 }}>
            {BOARD_FILES.map((file) => (
              <div key={file} style={{ width: BOARD_SIZE / 8, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#92400e', fontSize: 18, letterSpacing: 1 }}>{file}</div>
            ))}
          </div>
          {/* Board shadow */}
          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: '0 10px 40px 0 rgba(0,0,0,0.35)', borderRadius: 'inherit', zIndex: -1 }} />
        </div>
      </div>
      {/* Status Bar */}
      <div className="w-full max-w-[420px] md:max-w-[520px] lg:max-w-[640px] mx-auto mt-2">
        <div className="rounded-xl px-4 py-3 text-center shadow-lg bg-gradient-to-r from-blue-700 to-blue-900">
          <p className="text-white font-bold text-base md:text-lg tracking-wide">
            {gameState.gameStatus === 'active'
              ? `${gameState.isWhiteTurn ? '⚪ White' : '⚫ Black'} to move`
              : (
                <>
                  {gameState.gameStatus === 'checkmate' && '♔ Checkmate!'}
                  {gameState.gameStatus === 'stalemate' && '⚖️ Stalemate'}
                  {gameState.gameStatus === 'draw' && '🤝 Draw'}
                  {gameState.gameStatus === 'resigned' && '🏳️ Resigned'}
                </>
              )}
          </p>
        </div>
      </div>
    </div>
  );
};
