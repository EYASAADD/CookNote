import { Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { ChipGroup } from '@/components/molecules/ChipGroup';
import { FormField } from '@/components/molecules/FormField';
import { IngredientFields } from '@/components/molecules/IngredientFields';
import { PhotoField } from '@/components/molecules/PhotoField';
import { ServingsSelector } from '@/components/molecules/ServingsSelector';
import { StepField } from '@/components/molecules/StepField';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import { useRecipeForm } from '@/hooks/useRecipeForm';
import type { MyRecipesScreenProps } from '@/navigation/types';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/spacing';
import { CATEGORIES, DIFFICULTIES } from '@/utils/guards';
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from '@/utils/recipeLabels';

export function RecipeFormScreen({
  navigation,
  route,
}: MyRecipesScreenProps<'RecipeForm'>) {
  const recipeId = route.params?.recipeId;
  const { recipe, addMyRecipe, updateMyRecipe } = useRecipesStore(
    useShallow(state => ({
      recipe: state.myRecipes.find(({ id }) => id === recipeId),
      addMyRecipe: state.addMyRecipe,
      updateMyRecipe: state.updateMyRecipe,
    })),
  );
  const form = useRecipeForm(recipe);
  const { values, errors, change } = form;
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const handleSave = async () => {
    const input = form.submit();
    if (!input) {
      return;
    }
    setIsSaving(true);
    setHasFailed(false);
    try {
      if (recipe) {
        await updateMyRecipe(recipe.id, input);
        navigation.goBack();
      } else {
        const newId = await addMyRecipe(input);
        navigation.replace('RecipeDetail', { recipeId: newId });
      }
    } catch {
      setHasFailed(true);
      setIsSaving(false);
    }
  };

  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header
          title={recipe ? 'Modifier la recette' : 'Nouvelle recette'}
          onBack={() => navigation.goBack()}
        />
      }
      footer={
        <View style={styles.section}>
          {form.isInvalid || hasFailed ? (
            <AppText variant="caption" color="danger">
              {hasFailed
                ? "La recette n'a pas pu être enregistrée. Réessaie."
                : 'Corrige les champs signalés avant d’enregistrer.'}
            </AppText>
          ) : null}
          <Button label="Enregistrer" loading={isSaving} onPress={handleSave} />
        </View>
      }
    >
      <FormField
        label="Titre"
        value={values.title}
        onChangeText={title => change({ title })}
        error={errors.title}
      />
      <PhotoField
        photo={values.image}
        category={values.category}
        onChange={image => change({ image })}
      />
      <ChipGroup
        label="Catégorie"
        options={CATEGORIES}
        labels={CATEGORY_LABELS}
        value={values.category}
        onChange={category => change({ category })}
      />
      <ChipGroup
        label="Difficulté"
        options={DIFFICULTIES}
        labels={DIFFICULTY_LABELS}
        value={values.difficulty}
        onChange={difficulty => change({ difficulty })}
      />
      <FormField
        label="Durée (minutes)"
        value={values.durationMin}
        onChangeText={durationMin => change({ durationMin })}
        error={errors.durationMin}
        keyboardType="number-pad"
      />
      <View style={styles.servings}>
        <AppText variant="label">Nombre de personnes</AppText>
        <ServingsSelector
          value={values.servings}
          onChange={servings => change({ servings })}
        />
      </View>

      <View style={styles.section}>
        <AppText variant="heading" accessibilityRole="header">
          Ingrédients
        </AppText>
        {values.ingredients.map((row, index) => (
          <IngredientFields
            key={row.key}
            row={row}
            position={index + 1}
            error={errors.rows[row.key]}
            onChange={changes => form.changeIngredient(row.key, changes)}
            onRemove={() => form.removeIngredient(row.key)}
          />
        ))}
        {errors.ingredients ? (
          <AppText variant="caption" color="danger">
            {errors.ingredients}
          </AppText>
        ) : null}
        <Button
          label="Ajouter un ingrédient"
          icon={Plus}
          variant="secondary"
          onPress={form.addIngredient}
        />
      </View>

      <View style={styles.section}>
        <AppText variant="heading" accessibilityRole="header">
          Étapes
        </AppText>
        {values.steps.map((row, index) => (
          <StepField
            key={row.key}
            value={row.text}
            position={index + 1}
            onChangeText={text => form.changeStep(row.key, text)}
            onRemove={() => form.removeStep(row.key)}
          />
        ))}
        {errors.steps ? (
          <AppText variant="caption" color="danger">
            {errors.steps}
          </AppText>
        ) : null}
        <Button
          label="Ajouter une étape"
          icon={Plus}
          variant="secondary"
          onPress={form.addStep}
        />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  servings: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
});
