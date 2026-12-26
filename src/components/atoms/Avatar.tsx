import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { radius, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { getInitials } from '@/utils/getInitials';
import { AppText } from './AppText';

interface AvatarProps {
  name: string;
  accessibilityLabel: string;
  onPress: () => void;
}

export function Avatar({ name, accessibilityLabel, onPress }: AvatarProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[styles.avatar, { backgroundColor: colors.surface }]}
    >
      <AppText variant="label">{getInitials(name)}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
});
