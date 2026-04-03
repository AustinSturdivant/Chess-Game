import type { GameSave } from '../types';

const STORAGE_KEY = 'chess_saved_games';

export const saveGameToStorage = (game: GameSave): void => {
  const games = getAllGames();
  const index = games.findIndex((g) => g.id === game.id);

  if (index >= 0) {
    games[index] = game;
  } else {
    games.push(game);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
};

export const getAllGames = (): GameSave[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse saved games:', e);
    return [];
  }
};

export const getGameById = (id: string): GameSave | undefined => {
  const games = getAllGames();
  return games.find((g) => g.id === id);
};

export const deleteGameFromStorage = (id: string): void => {
  const games = getAllGames();
  const filtered = games.filter((g) => g.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const deleteAllGames = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const exportGame = (game: GameSave): string => {
  return JSON.stringify(game, null, 2);
};

export const importGame = (json: string): GameSave | null => {
  try {
    return JSON.parse(json) as GameSave;
  } catch (e) {
    console.error('Failed to import game:', e);
    return null;
  }
};
