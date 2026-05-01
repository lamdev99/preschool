import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  isMuted: boolean;
  volume: number;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
  bgMusicEnabled: boolean;
  toggleBgMusic: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isMuted: false,
      volume: 0.5,
      bgMusicEnabled: true,
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      setVolume: (volume) => set({ volume }),
      toggleBgMusic: () => set((state) => ({ bgMusicEnabled: !state.bgMusicEnabled })),
    }),
    {
      name: 'kidlearn-app-settings',
    }
  )
);
