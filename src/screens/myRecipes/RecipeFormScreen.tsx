import React from 'react';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { MyRecipesScreenProps } from '@/navigation/types';

export function RecipeFormScreen({
  navigation,
  route,
}: MyRecipesScreenProps<'RecipeForm'>) {
  const isEditing = route.params?.recipeId !== undefined;
  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header
          title={isEditing ? 'Modifier la recette' : 'Nouvelle recette'}
          onBack={() => navigation.goBack()}
        />
      }
    >
      <StateMessage kind="empty" message="Le formulaire arrive bientôt." />
    </AppLayout>
  );
}
