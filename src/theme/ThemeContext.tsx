import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { readThemeMode, writeThemeMode } from '@/store/storage';
import type { ThemeMode } from '@/types/theme';
import { darkColors, lightColors, type ThemeColors } from './colors';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ThemeColors;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

interface ThemeProviderProps {
  /** Le thème est enregistré séparément pour chaque utilisateur. */
  userId: string | null;
  children: React.ReactNode;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ userId, children }: ThemeProviderProps) {
  const systemMode: ThemeMode = useColorScheme() === 'dark' ? 'dark' : 'light';
  const savedMode = useMemo(() => readThemeMode(userId), [userId]);
  const [choice, setChoice] = useState<{
    userId: string | null;
    mode: ThemeMode;
  } | null>(null);

  // Un choix fait par un utilisateur ne s'applique jamais à un autre.
  const chosenMode = choice?.userId === userId ? choice.mode : savedMode;
  const mode = chosenMode ?? systemMode;

  const setMode = useCallback(
    (next: ThemeMode) => {
      writeThemeMode(userId, next);
      setChoice({ userId, mode: next });
    },
    [userId],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      colors: mode === 'dark' ? darkColors : lightColors,
      setMode,
      toggleMode: () => setMode(mode === 'dark' ? 'light' : 'dark'),
    }),
    [mode, setMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme doit être utilisé dans un ThemeProvider');
  }
  return context;
}
