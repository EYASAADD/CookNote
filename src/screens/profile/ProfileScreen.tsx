import { LogOut } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { RootScreenProps } from '@/navigation/types';
import { selectCurrentUser, useAuthStore } from '@/store/useAuthStore';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

export function ProfileScreen({ navigation }: RootScreenProps<'Profile'>) {
  const { mode, colors, toggleMode } = useTheme();
  const { user, signOut } = useAuthStore(
    useShallow(state => ({
      user: selectCurrentUser(state),
      signOut: state.signOut,
    })),
  );

  return (
    <AppLayout
      header={
        <Header
          title={user?.name ?? ''}
          subtitle={user?.email}
          onBack={() => navigation.goBack()}
        />
      }
    >
      <View
        style={[
          styles.row,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <AppText variant="label">Thème sombre</AppText>
        <Switch
          accessibilityLabel="Thème sombre"
          value={mode === 'dark'}
          onValueChange={toggleMode}
          trackColor={{ false: colors.textMuted, true: colors.accent }}
          thumbColor={colors.surface}
        />
      </View>
      <Button
        label="Se déconnecter"
        icon={LogOut}
        variant="danger"
        onPress={signOut}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
});
