import { Download, Upload } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { useRecipeTransfer } from '@/hooks/useRecipeTransfer';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/spacing';

export function RecipeTransfer() {
  const hasRecipes = useRecipesStore(state => state.myRecipes.length > 0);
  const { running, result, exportRecipes, importRecipes } = useRecipeTransfer();

  return (
    <View style={styles.section}>
      <AppText variant="heading" accessibilityRole="header">
        Sauvegarder mes recettes
      </AppText>
      <AppText color="textMuted">
        Un fichier JSON avec les recettes que tu as créées, sans leurs photos.
      </AppText>
      <Button
        label="Exporter mes recettes"
        icon={Upload}
        variant="secondary"
        loading={running === 'export'}
        disabled={!hasRecipes || running !== null}
        onPress={exportRecipes}
      />
      <Button
        label="Importer des recettes"
        icon={Download}
        variant="secondary"
        loading={running === 'import'}
        disabled={running !== null}
        onPress={importRecipes}
      />
      {result ? (
        <AppText
          accessibilityLiveRegion="polite"
          color={result.isError ? 'danger' : 'success'}
        >
          {result.message}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
});
