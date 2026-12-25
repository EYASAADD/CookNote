import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { AppText } from '@/components/atoms/AppText';
import { CategoryCard } from '@/components/molecules/CategoryCard';
import {
  NO_FILTERS,
  RecipeFilterBar,
} from '@/components/molecules/RecipeFilterBar';
import { SearchBar } from '@/components/molecules/SearchBar';
import { StateMessage } from '@/components/molecules/StateMessage';
import { FeaturedRecipe } from '@/components/organisms/FeaturedRecipe';
import { RecipeList } from '@/components/organisms/RecipeList';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import type { DiscoverScreenProps } from '@/navigation/types';
import { selectCurrentUser, useAuthStore } from '@/store/useAuthStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/spacing';
import type { Category } from '@/types/recipe';
import { countByCategory } from '@/utils/countByCategory';
import { filterRecipes } from '@/utils/filterRecipes';
import { CATEGORIES } from '@/utils/guards';

export function DiscoverScreen({
  navigation,
}: DiscoverScreenProps<'Discover'>) {
  const userName = useAuthStore(state => selectCurrentUser(state)?.name ?? '');
  const { catalog, featured, searchResults } = useRecipesStore(
    useShallow(state => ({
      catalog: state.catalog,
      featured: state.featured,
      searchResults: state.searchResults,
    })),
  );
  const { loadDiscover, drawFeatured, search } = useRecipesStore(
    useShallow(state => ({
      loadDiscover: state.loadDiscover,
      drawFeatured: state.drawFeatured,
      search: state.search,
    })),
  );
  const [text, setText] = useState('');
  const [filters, setFilters] = useState(NO_FILTERS);
  const query = useDebouncedValue(text.trim());

  const isSearching =
    query !== '' || filters.difficulty !== null || filters.maxDuration !== null;

  useEffect(() => {
    loadDiscover();
  }, [loadDiscover]);

  useEffect(() => {
    if (isSearching) {
      search(query);
    }
  }, [isSearching, query, search]);

  const counts = useMemo(() => countByCategory(catalog.data ?? []), [catalog]);
  const results = useMemo(
    () => filterRecipes(searchResults.data ?? [], filters),
    [searchResults, filters],
  );

  const openRecipe = useCallback(
    (recipeId: string) => navigation.navigate('RecipeDetail', { recipeId }),
    [navigation],
  );
  const openCategory = useCallback(
    (category: Category) => navigation.navigate('Category', { category }),
    [navigation],
  );

  return (
    <AppLayout
      safeBottom={false}
      scrollable={false}
      header={
        <TabHeader
          title={`Bonjour ${userName}`}
          subtitle="On cuisine quoi aujourd'hui ?"
        >
          <SearchBar value={text} onChangeText={setText} />
        </TabHeader>
      }
    >
      <RecipeFilterBar filters={filters} onChange={setFilters} />
      {isSearching ? (
        <RecipeList
          recipes={results}
          status={searchResults.status}
          emptyMessage="Aucune recette ne correspond. Essaie un autre mot ou retire un filtre."
          onRetry={() => search(query)}
          onPressRecipe={openRecipe}
        />
      ) : (
        <FlatList
          data={catalog.status === 'success' ? CATEGORIES : []}
          keyExtractor={category => category}
          numColumns={2}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              <CategoryCard
                category={item}
                count={counts[item] ?? 0}
                onPress={openCategory}
              />
            </View>
          )}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              <FeaturedRecipe
                featured={featured}
                onDraw={drawFeatured}
                onPressRecipe={openRecipe}
              />
              <AppText variant="heading" accessibilityRole="header">
                Catégories
              </AppText>
            </View>
          }
          ListEmptyComponent={
            catalog.status === 'error' ? (
              <StateMessage
                kind="error"
                message="Impossible de charger les catégories."
                onRetry={loadDiscover}
              />
            ) : (
              <StateMessage kind="loading" />
            )
          }
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, padding: spacing.lg },
  header: { gap: spacing.xl },
  row: { gap: spacing.md },
  cell: { flex: 1, maxWidth: '50%' },
});
