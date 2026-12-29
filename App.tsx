import React from 'react';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { LaunchCover } from '@/components/organisms/LaunchCover';
import { useStoresHydrated } from '@/hooks/useStoresHydrated';
import { RootNavigator } from '@/navigation/RootNavigator';
import { useAuthStore } from '@/store/useAuthStore';
import { connectUserStores } from '@/store/userStores';
import { ThemeProvider } from '@/theme/ThemeContext';

connectUserStores();

export default function App() {
  const isHydrated = useStoresHydrated();
  const userId = useAuthStore(state => state.sessionUserId);

  if (!isHydrated) {
    return null;
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider userId={userId}>
        <RootNavigator />
        <LaunchCover />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
