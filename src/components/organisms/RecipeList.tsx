import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { RecipeCard } from '@/components/molecules/RecipeCard';
import { StateMessage } from '@/components/molecules/StateMessage';
import { spacing } from '@/theme/spacing';
import type { Recipe } from '@/types/recipe';
import type { AsyncStatus } from '@/types/status';

interface RecipeListProps {
  recipes: Recipe[];
  status: AsyncStatus;
  emptyMessage: string;
  onRetry: () => void;
  onPressRecipe: (recipeId: string) => void;
}

/** Grille de recettes avec ses états : chargement, vide, erreur. */
export function RecipeList({
  recipes,
  status,
  emptyMessage,
  onRetry,
  onPressRecipe,
}: RecipeListProps) {
  const renderItem = useCallback(
    ({ item }: { item: Recipe }) => (
      <View style={styles.cell}>
        <RecipeCard recipe={item} onPress={onPressRecipe} />
      </View>
    ),
    [onPressRecipe],
  );

  if (status === 'error') {
    return (
      <StateMessage
        kind="error"
        message="Impossible de charger les recettes."
        onRetry={onRetry}
      />
    );
  }
  if (status !== 'success') {
    return <StateMessage kind="loading" />;
  }

  return (
    <FlatList
      data={recipes}
      keyExtractor={({ id }) => id}
      numColumns={2}
      renderItem={renderItem}
      keyboardShouldPersistTaps="handled"
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      ListEmptyComponent={<StateMessage kind="empty" message={emptyMessage} />}
    />
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, padding: spacing.lg },
  row: { gap: spacing.md },
  // Une carte seule sur sa ligne garde la largeur d'une colonne.
  cell: { flex: 1, maxWidth: '50%' },
});
