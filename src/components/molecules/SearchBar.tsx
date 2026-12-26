import { Search, X } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Input } from '@/components/atoms/Input';
import { spacing, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Rechercher une recette',
}: SearchBarProps) {
  const { colors } = useTheme();
  return (
    <View>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        accessibilityLabel={placeholder}
        autoCorrect={false}
        returnKeyType="search"
        style={styles.input}
      />
      <View style={styles.searchIcon} pointerEvents="none">
        <Search size={20} color={colors.textMuted} />
      </View>
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Effacer la recherche"
          onPress={() => onChangeText('')}
          style={styles.clear}
        >
          <X size={20} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { paddingLeft: TOUCH_SIZE, paddingRight: TOUCH_SIZE },
  searchIcon: {
    position: 'absolute',
    left: spacing.lg,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  clear: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
