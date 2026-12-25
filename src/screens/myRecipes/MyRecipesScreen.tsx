import React from 'react';
import { Button } from '@/components/atoms/Button';
import { StateMessage } from '@/components/molecules/StateMessage';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import type { MyRecipesScreenProps } from '@/navigation/types';

export function MyRecipesScreen({
  navigation,
}: MyRecipesScreenProps<'MyRecipes'>) {
  return (
    <AppLayout safeBottom={false} header={<TabHeader title="Mes recettes" />}>
      <StateMessage kind="empty" message="Aucune recette enregistrée." />
      <Button
        label="Créer une recette"
        onPress={() => navigation.navigate('RecipeForm')}
      />
    </AppLayout>
  );
}
