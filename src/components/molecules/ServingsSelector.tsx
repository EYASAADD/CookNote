import { Minus, Plus, type LucideIcon } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { MAX_SERVINGS, MIN_SERVINGS } from '@/utils/scaleQuantity';

interface ServingsSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

export function ServingsSelector({ value, onChange }: ServingsSelectorProps) {
  const { colors } = useTheme();

  const renderStep = (Icon: LucideIcon, label: string, next: number) => {
    const isDisabled = next < MIN_SERVINGS || next > MAX_SERVINGS;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: isDisabled }}
        disabled={isDisabled}
        hitSlop={spacing.xs}
        onPress={() => onChange(next)}
        style={[
          styles.step,
          { backgroundColor: colors.soft },
          isDisabled && styles.disabled,
        ]}
      >
        <Icon size={18} color={colors.text} />
      </Pressable>
    );
  };

  return (
    <View style={styles.row}>
      {renderStep(Minus, 'Une personne de moins', value - 1)}
      <AppText variant="label" accessibilityLiveRegion="polite">
        {`${value} pers.`}
      </AppText>
      {renderStep(Plus, 'Une personne de plus', value + 1)}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  step: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  disabled: { opacity: 0.4 },
});
