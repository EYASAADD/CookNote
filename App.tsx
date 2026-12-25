import React from 'react';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { DesignSystemScreen } from '@/screens/DesignSystemScreen';
import { ThemeProvider } from '@/theme/ThemeContext';

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider userId={null}>
        <DesignSystemScreen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
