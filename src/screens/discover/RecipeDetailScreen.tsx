import { ArrowLeft, Heart } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from '@/components/atoms/IconButton';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { RecipeContent } from '@/components/organisms/RecipeContent';
import { AppLayout } from '@/components/templates/AppLayout';
import type {
  DiscoverScreenProps,
  MyRecipesScreenProps,
} from '@/navigation/types';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/spacing';
import { IDLE_RESOURCE } from '@/types/resource';

/** Même écran dans les onglets Découvrir et Mes recettes. */
type RecipeDetailProps =
  | DiscoverScreenProps<'RecipeDetail'>
  | MyRecipesScreenProps<'RecipeDetail'>;

export function RecipeDetailScreen({ navigation, route }: RecipeDetailProps) {
  const { recipeId } = route.params;
  const { top } = useSafeAreaInsets();
  const {
    status,
    data: recipe,
    error,
  } = useRecipesStore(state => state.details[recipeId] ?? IDLE_RESOURCE);
  const loadRecipe = useRecipesStore(state => state.loadRecipe);
  const isFavorite = useFavoritesStore(state =>
    state.recipeIds.includes(recipeId),
  );
  const toggleFavorite = useFavoritesStore(state => state.toggleFavorite);

  useEffect(() => {
    loadRecipe(recipeId);
  }, [recipeId, loadRecipe]);

  const goBack = () => navigation.goBack();

  if (!recipe) {
    return (
      <AppLayout
        safeBottom={false}
        header={<Header title="Recette" onBack={goBack} />}
      >
        {status !== 'error' ? <StateMessage kind="loading" /> : null}
        {status === 'error' && error === 'not-found' ? (
          <StateMessage kind="empty" message="Cette recette n'existe pas." />
        ) : null}
        {status === 'error' && error !== 'not-found' ? (
          <StateMessage
            kind="error"
            message="Impossible de charger la recette."
            onRetry={() => loadRecipe(recipeId)}
          />
        ) : null}
      </AppLayout>
    );
  }

  return (
    <AppLayout safeBottom={false} scrollable={false} isFullBleed>
      <ScrollView>
        <RecipeContent key={recipe.id} recipe={recipe} />
      </ScrollView>
      <View style={[styles.actions, { top: top + spacing.md }]}>
        <IconButton
          icon={ArrowLeft}
          accessibilityLabel="Retour"
          onPress={goBack}
        />
        <View style={styles.spacer} />
        <IconButton
          icon={Heart}
          accessibilityLabel={
            isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'
          }
          active={isFavorite}
          onPress={() => toggleFavorite(recipeId)}
        />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  actions: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  spacer: { flex: 1 },
});
