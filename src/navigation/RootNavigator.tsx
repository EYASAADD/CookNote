import {
  DefaultTheme,
  NavigationContainer,
  type Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import BootSplash from 'react-native-bootsplash';
import { QrScannerScreen } from '@/screens/journal/QrScannerScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { useAuthStore } from '@/store/useAuthStore';
import { useTheme } from '@/theme/ThemeContext';
import { AppTabs } from './AppTabs';
import { AuthStack } from './AuthStack';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// App n'affiche ce navigateur qu'une fois les stores relus : le premier écran
// visible est donc le bon, connexion ou onglets.
const hideSplash = () => BootSplash.hide({ fade: true });

export function RootNavigator() {
  const { mode, colors } = useTheme();
  const isSignedIn = useAuthStore(state => state.sessionUserId !== null);

  // Évite un flash blanc entre deux écrans quand le thème est sombre.
  const navigationTheme = useMemo<Theme>(
    () => ({
      ...DefaultTheme,
      dark: mode === 'dark',
      colors: {
        ...DefaultTheme.colors,
        primary: colors.accent,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
      },
    }),
    [mode, colors],
  );

  return (
    <NavigationContainer theme={navigationTheme} onReady={hideSplash}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isSignedIn ? (
          <>
            <Stack.Screen name="App" component={AppTabs} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen
              name="QrScanner"
              component={QrScannerScreen}
              options={{ presentation: 'modal' }}
            />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
