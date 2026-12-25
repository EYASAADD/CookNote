import React from 'react';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type {
  DiscoverScreenProps,
  MyRecipesScreenProps,
} from '@/navigation/types';

/** Même écran dans les onglets Découvrir et Mes recettes. */
type RecipeDetailProps =
  | DiscoverScreenProps<'RecipeDetail'>
  | MyRecipesScreenProps<'RecipeDetail'>;

export function RecipeDetailScreen({ navigation, route }: RecipeDetailProps) {
  return (
    <AppLayout
      safeBottom={false}
      header={<Header title="Recette" onBack={() => navigation.goBack()} />}
    >
      <StateMessage
        kind="empty"
        message={`Détail de la recette ${route.params.recipeId}.`}
      />
    </AppLayout>
  );
}
