import { Plus } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { Button } from '@/components/atoms/Button';
import { SegmentedControl } from '@/components/molecules/SegmentedControl';
import { RecipeList } from '@/components/organisms/RecipeList';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import type { MyRecipesScreenProps } from '@/navigation/types';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/spacing';

const SEGMENTS = [
  { value: 'favorites', label: 'Favoris' },
  { value: 'mine', label: 'Créées par moi' },
] as const;

type Segment = (typeof SEGMENTS)[number]['value'];

export function MyRecipesScreen({
  navigation,
}: MyRecipesScreenProps<'MyRecipes'>) {
  const [segment, setSegment] = useState<Segment>('favorites');
  const favoriteIds = useFavoritesStore(state => state.recipeIds);
  const { catalog, myRecipes, loadCatalog } = useRecipesStore(
    useShallow(state => ({
      catalog: state.catalog,
      myRecipes: state.myRecipes,
      loadCatalog: state.loadCatalog,
    })),
  );

  // Le catalogue est souvent déjà chargé par l'onglet Découvrir.
  useEffect(() => {
    if (catalog.status === 'idle') {
      loadCatalog();
    }
  }, [catalog.status, loadCatalog]);

  const favorites = useMemo(
    () =>
      [...myRecipes, ...(catalog.data ?? [])].filter(({ id }) =>
        favoriteIds.includes(id),
      ),
    [myRecipes, catalog.data, favoriteIds],
  );

  const openRecipe = useCallback(
    (recipeId: string) => navigation.navigate('RecipeDetail', { recipeId }),
    [navigation],
  );

  return (
    <AppLayout
      safeBottom={false}
      scrollable={false}
      header={
        <TabHeader title="Mes recettes">
          <SegmentedControl
            segments={SEGMENTS}
            value={segment}
            onChange={setSegment}
          />
        </TabHeader>
      }
      footer={
        <Button
          label="Créer une recette"
          icon={Plus}
          onPress={() => navigation.navigate('RecipeForm')}
        />
      }
    >
      <View style={styles.list}>
        {segment === 'favorites' ? (
          <RecipeList
            recipes={favorites}
            status={catalog.status}
            emptyMessage="Aucun favori. Touche le cœur d'une recette pour la retrouver ici."
            onRetry={loadCatalog}
            onPressRecipe={openRecipe}
          />
        ) : (
          <RecipeList
            recipes={myRecipes}
            status="success"
            emptyMessage="Tu n'as pas encore créé de recette."
            onRetry={loadCatalog}
            onPressRecipe={openRecipe}
          />
        )}
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, marginTop: -spacing.sm },
});
