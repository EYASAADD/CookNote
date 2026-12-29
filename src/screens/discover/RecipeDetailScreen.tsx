import {
  ArrowLeft,
  Check,
  Heart,
  Pencil,
  QrCode,
  ShoppingBag,
  Trash2,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/atoms/Button';
import { IconButton } from '@/components/atoms/IconButton';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { RecipeContent } from '@/components/organisms/RecipeContent';
import { ShareRecipeModal } from '@/components/organisms/ShareRecipeModal';
import { AppLayout } from '@/components/templates/AppLayout';
import { useRecipe } from '@/hooks/useRecipe';
import { useTemporaryFlag } from '@/hooks/useTemporaryFlag';
import type { RecipeDetailScreenProps } from '@/navigation/types';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';
import { spacing } from '@/theme/spacing';

export function RecipeDetailScreen({
  navigation,
  route,
}: RecipeDetailScreenProps) {
  const { recipeId } = route.params;
  const { top } = useSafeAreaInsets();
  const { status, data: recipe, error, isMine, reload } = useRecipe(recipeId);
  const deleteMyRecipe = useRecipesStore(state => state.deleteMyRecipe);
  const isFavorite = useFavoritesStore(state =>
    state.recipeIds.includes(recipeId),
  );
  const toggleFavorite = useFavoritesStore(state => state.toggleFavorite);

  const addToShopping = useShoppingStore(state => state.addRecipe);
  const { isRaised: isJustAdded, raise: confirmAdded } = useTemporaryFlag();
  // Tant que l'utilisateur n'a rien choisi, on suit la recette.
  const [chosenServings, setChosenServings] = useState<number | null>(null);

  const [isSharing, setIsSharing] = useState(false);

  const goBack = () => navigation.goBack();

  const confirmDelete = () =>
    Alert.alert(
      'Supprimer cette recette ?',
      'Elle sera retirée de tes recettes et de tes favoris.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            goBack();
            deleteMyRecipe(recipeId);
          },
        },
      ],
    );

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
            onRetry={reload}
          />
        ) : null}
      </AppLayout>
    );
  }

  const servings = chosenServings ?? recipe.servings;

  const handleAddToShopping = () => {
    addToShopping(recipe, servings);
    confirmAdded();
  };

  return (
    <AppLayout
      safeBottom={false}
      scrollable={false}
      isFullBleed
      footer={
        <Button
          label={
            isJustAdded ? 'Ajouté à ta liste' : 'Ajouter à ma liste de courses'
          }
          icon={isJustAdded ? Check : ShoppingBag}
          onPress={handleAddToShopping}
        />
      }
    >
      <ScrollView>
        <RecipeContent
          recipe={recipe}
          servings={servings}
          onChangeServings={setChosenServings}
        />
      </ScrollView>
      <View style={[styles.actions, { top: top + spacing.md }]}>
        <IconButton
          icon={ArrowLeft}
          accessibilityLabel="Retour"
          onPress={goBack}
        />
        <View style={styles.spacer} />
        {isMine ? (
          <>
            <IconButton
              icon={Pencil}
              accessibilityLabel="Modifier la recette"
              onPress={() =>
                navigation.navigate('MyRecipesTab', {
                  screen: 'RecipeForm',
                  params: { recipeId },
                })
              }
            />
            <IconButton
              icon={Trash2}
              accessibilityLabel="Supprimer la recette"
              onPress={confirmDelete}
            />
          </>
        ) : null}
        <IconButton
          icon={QrCode}
          accessibilityLabel="Partager la recette"
          onPress={() => setIsSharing(true)}
        />
        <IconButton
          icon={Heart}
          accessibilityLabel={
            isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'
          }
          active={isFavorite}
          onPress={() => toggleFavorite(recipeId)}
        />
      </View>
      <ShareRecipeModal
        recipe={recipe}
        isMine={isMine}
        isVisible={isSharing}
        onClose={() => setIsSharing(false)}
      />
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
