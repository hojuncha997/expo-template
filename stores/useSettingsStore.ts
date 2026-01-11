import { create } from 'zustand';

type ColorScheme = 'light' | 'dark' | 'system';

interface SettingsState {
  colorScheme: ColorScheme;
  hapticEnabled: boolean;
  setColorScheme: (scheme: ColorScheme) => void;
  setHapticEnabled: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  colorScheme: 'system',
  hapticEnabled: true,
  setColorScheme: (scheme) => set({ colorScheme: scheme }),
  setHapticEnabled: (enabled) => set({ hapticEnabled: enabled }),
}));
