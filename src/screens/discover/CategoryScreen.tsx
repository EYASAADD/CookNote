import React, { useCallback, useEffect } from 'react';
import { RecipeList } from '@/components/organisms/RecipeList';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { DiscoverScreenProps } from '@/navigation/types';
import { useRecipesStore } from '@/store/useRecipesStore';
import { IDLE_RESOURCE } from '@/types/resource';
import { CATEGORY_LABELS } from '@/utils/recipeLabels';

export function CategoryScreen({
  navigation,
  route,
}: DiscoverScreenProps<'Category'>) {
  const { category } = route.params;
  const { status, data } = useRecipesStore(
    state => state.byCategory[category] ?? IDLE_RESOURCE,
  );
  const loadCategory = useRecipesStore(state => state.loadCategory);

  useEffect(() => {
    loadCategory(category);
  }, [category, loadCategory]);

  const openRecipe = useCallback(
    (recipeId: string) => navigation.navigate('RecipeDetail', { recipeId }),
    [navigation],
  );

  return (
    <AppLayout
      safeBottom={false}
      scrollable={false}
      header={
        <Header
          title={CATEGORY_LABELS[category]}
          onBack={() => navigation.goBack()}
        />
      }
    >
      <RecipeList
        recipes={data ?? []}
        status={status}
        emptyMessage="Aucune recette dans cette catégorie."
        onRetry={() => loadCategory(category)}
        onPressRecipe={openRecipe}
      />
    </AppLayout>
  );
}
