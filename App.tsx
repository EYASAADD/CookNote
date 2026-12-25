import React from 'react';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { useAuthHydrated } from '@/hooks/useAuthHydrated';
import { RootNavigator } from '@/navigation/RootNavigator';
import { useAuthStore } from '@/store/useAuthStore';
import { ThemeProvider } from '@/theme/ThemeContext';

export default function App() {
  const isHydrated = useAuthHydrated();
  const userId = useAuthStore(state => state.sessionUserId);

  if (!isHydrated) {
    return null;
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider userId={userId}>
        <RootNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
