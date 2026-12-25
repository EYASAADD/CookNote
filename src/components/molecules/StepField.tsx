import { Trash2 } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { IconButton } from '@/components/atoms/IconButton';
import { Input } from '@/components/atoms/Input';
import { spacing } from '@/theme/spacing';

interface StepFieldProps {
  value: string;
  position: number;
  onChangeText: (text: string) => void;
  onRemove: () => void;
}

export function StepField({
  value,
  position,
  onChangeText,
  onRemove,
}: StepFieldProps) {
  return (
    <View style={styles.line}>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={`Étape ${position}`}
        accessibilityLabel={`Étape ${position}`}
        multiline
        style={styles.fill}
      />
      <IconButton
        icon={Trash2}
        accessibilityLabel={`Supprimer l'étape ${position}`}
        onPress={onRemove}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', gap: spacing.sm },
  fill: { flex: 1 },
});
