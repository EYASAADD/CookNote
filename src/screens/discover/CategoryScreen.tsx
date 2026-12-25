import React from 'react';
import { Button } from '@/components/atoms/Button';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { DiscoverScreenProps } from '@/navigation/types';

export function CategoryScreen({
  navigation,
  route,
}: DiscoverScreenProps<'Category'>) {
  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header
          title={`Catégorie : ${route.params.category}`}
          onBack={() => navigation.goBack()}
        />
      }
    >
      <StateMessage kind="empty" message="Aucune recette pour le moment." />
      <Button
        label="Voir une recette"
        variant="secondary"
        onPress={() =>
          navigation.navigate('RecipeDetail', { recipeId: 'r-001' })
        }
      />
    </AppLayout>
  );
}
