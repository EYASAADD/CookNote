import { Shuffle } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { RecipeCard } from '@/components/molecules/RecipeCard';
import { StateMessage } from '@/components/molecules/StateMessage';
import { spacing } from '@/theme/spacing';
import type { Recipe } from '@/types/recipe';
import type { Resource } from '@/types/resource';

interface FeaturedRecipeProps {
  featured: Resource<Recipe>;
  onDraw: () => void;
  onPressRecipe: (recipeId: string) => void;
}

export function FeaturedRecipe({
  featured: { status, data },
  onDraw,
  onPressRecipe,
}: FeaturedRecipeProps) {
  const renderContent = () => {
    if (status === 'error') {
      return (
        <StateMessage
          kind="error"
          message="La recette du jour n'a pas pu être tirée."
          onRetry={onDraw}
        />
      );
    }
    if (!data) {
      return <StateMessage kind="loading" />;
    }
    return (
      <>
        <RecipeCard recipe={data} onPress={onPressRecipe} isLarge />
        <Button
          label="Tirer une autre recette"
          icon={Shuffle}
          variant="secondary"
          loading={status === 'loading'}
          onPress={onDraw}
        />
      </>
    );
  };

  return (
    <View style={styles.container}>
      <AppText variant="heading" accessibilityRole="header">
        Recette du jour
      </AppText>
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
});
