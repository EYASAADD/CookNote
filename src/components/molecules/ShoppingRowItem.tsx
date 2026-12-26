import { Check } from 'lucide-react-native';
import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { spacing, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { ShoppingRow } from '@/types/shopping';
import { formatQuantity } from '@/utils/scaleQuantity';

interface ShoppingRowItemProps {
  row: ShoppingRow;
  onToggle: (row: ShoppingRow) => void;
}

export const ShoppingRowItem = memo(function ShoppingRowItemView({
  row,
  onToggle,
}: ShoppingRowItemProps) {
  const { colors } = useTheme();
  const { name, isChecked } = row;
  const amount = `${formatQuantity(row.quantity)} ${row.unit}`.trim();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={`${name}, ${amount}`}
      accessibilityState={{ checked: isChecked }}
      onPress={() => onToggle(row)}
      style={[styles.row, { borderBottomColor: colors.border }]}
    >
      <View
        style={[
          styles.box,
          { borderColor: isChecked ? colors.accent : colors.textMuted },
          isChecked && { backgroundColor: colors.accent },
        ]}
      >
        {isChecked ? (
          <Check size={16} strokeWidth={3} color={colors.onAccent} />
        ) : null}
      </View>
      <AppText
        color={isChecked ? 'textMuted' : 'text'}
        style={[styles.name, isChecked && styles.checked]}
      >
        {name}
      </AppText>
      <AppText color="textMuted">{amount}</AppText>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    minHeight: TOUCH_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  box: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 8,
  },
  name: { flex: 1 },
  checked: { textDecorationLine: 'line-through' },
});
