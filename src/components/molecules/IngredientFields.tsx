import { Trash2 } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { IconButton } from '@/components/atoms/IconButton';
import { Input } from '@/components/atoms/Input';
import { spacing } from '@/theme/spacing';
import type { IngredientRow } from '@/utils/recipeForm';

interface IngredientFieldsProps {
  row: IngredientRow;
  position: number;
  error?: string;
  onChange: (changes: Partial<IngredientRow>) => void;
  onRemove: () => void;
}

export function IngredientFields({
  row,
  position,
  error,
  onChange,
  onRemove,
}: IngredientFieldsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.line}>
        <Input
          value={row.name}
          onChangeText={name => onChange({ name })}
          placeholder="Ingrédient"
          accessibilityLabel={`Ingrédient ${position}`}
          hasError={Boolean(error)}
          style={styles.fill}
        />
        <IconButton
          icon={Trash2}
          accessibilityLabel={`Supprimer l'ingrédient ${position}`}
          onPress={onRemove}
        />
      </View>
      <View style={styles.line}>
        <Input
          value={row.quantity}
          onChangeText={quantity => onChange({ quantity })}
          placeholder="Quantité"
          accessibilityLabel={`Quantité de l'ingrédient ${position}`}
          keyboardType="decimal-pad"
          hasError={Boolean(error)}
          style={styles.fill}
        />
        <Input
          value={row.unit}
          onChangeText={unit => onChange({ unit })}
          placeholder="Unité (g, ml…)"
          accessibilityLabel={`Unité de l'ingrédient ${position}`}
          autoCapitalize="none"
          style={styles.fill}
        />
      </View>
      {error ? (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm, marginBottom: spacing.sm },
  line: { flexDirection: 'row', gap: spacing.sm },
  fill: { flex: 1 },
});
