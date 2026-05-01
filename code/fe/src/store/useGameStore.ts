import { create } from 'zustand';

export type GameType = 'memory_match' | 'matching_game' | null;

interface GameState {
  // User Info
  userName: string;
  setUserName: (name: string) => void;

  // Selection
  selectedThemeId: string | null;
  setSelectedThemeId: (id: string | null) => void;
  selectedGameType: GameType;
  setSelectedGameType: (type: GameType) => void;

  // Game Session
  gameState: 'idle' | 'playing' | 'finished';
  score: number;
  startTime: number | null;
  endTime: number | null;
  duration: number; // in seconds

  // Actions
  startGame: () => void;
  finishGame: (finalScore: number) => void;
  resetGame: () => void;
  incrementScore: (points?: number) => void;
  updateDuration: (seconds: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
  userName: '',
  setUserName: (userName) => set({ userName }),

  selectedThemeId: null,
  setSelectedThemeId: (selectedThemeId) => set({ selectedThemeId }),
  selectedGameType: null,
  setSelectedGameType: (selectedGameType) => set({ selectedGameType }),

  gameState: 'idle',
  score: 0,
  startTime: null,
  endTime: null,
  duration: 0,

  startGame: () => set({ 
    gameState: 'playing', 
    score: 0, 
    startTime: Date.now(), 
    endTime: null,
    duration: 0 
  }),

  finishGame: (finalScore) => set((state) => ({ 
    gameState: 'finished', 
    score: finalScore, 
    endTime: Date.now(),
    duration: state.startTime ? Math.floor((Date.now() - state.startTime) / 1000) : 0
  })),

  resetGame: () => set({ 
    gameState: 'idle', 
    score: 0, 
    startTime: null, 
    endTime: null,
    duration: 0 
  }),

  incrementScore: (points = 1) => set((state) => ({ score: state.score + points })),
  
  updateDuration: (seconds) => set({ duration: seconds }),
}));
