import { BookOpen, QrCode } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { DateField } from '@/components/molecules/DateField';
import { FormField } from '@/components/molecules/FormField';
import { RatingStars } from '@/components/molecules/RatingStars';
import { Header } from '@/components/organisms/Header';
import { PhotoField } from '@/components/organisms/PhotoField';
import { RecipePickerModal } from '@/components/organisms/RecipePickerModal';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAllRecipes } from '@/hooks/useAllRecipes';
import type { JournalScreenProps } from '@/navigation/types';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/spacing';
import type { Rating } from '@/types/journal';

export function NewEntryScreen({
  navigation,
  route,
}: JournalScreenProps<'NewEntry'>) {
  const recipeId = route.params?.recipeId;
  const { recipes } = useAllRecipes();
  // Le scan a déjà chargé la recette, même si le catalogue ne l'est pas encore.
  const scannedRecipe = useRecipesStore(state =>
    recipeId ? state.details[recipeId]?.data : null,
  );
  const recipe = recipes.find(({ id }) => id === recipeId) ?? scannedRecipe;
  const addEntry = useJournalStore(state => state.addEntry);

  const [photo, setPhoto] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString());
  const [rating, setRating] = useState<Rating | null>(null);
  const [comment, setComment] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const handleSave = async () => {
    setIsSubmitted(true);
    if (!recipe || !photo || !rating) {
      return;
    }
    setIsSaving(true);
    setHasFailed(false);
    try {
      await addEntry({
        recipeId: recipe.id,
        recipeTitle: recipe.title,
        photo,
        date,
        rating,
        comment: comment.trim(),
      });
      navigation.goBack();
    } catch {
      setHasFailed(true);
      setIsSaving(false);
    }
  };

  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header title="Nouvelle entrée" onBack={() => navigation.goBack()} />
      }
      footer={
        <View style={styles.section}>
          {hasFailed ? (
            <AppText variant="caption" color="danger">
              L'entrée n'a pas pu être enregistrée. Réessaie.
            </AppText>
          ) : null}
          <Button label="Enregistrer" loading={isSaving} onPress={handleSave} />
        </View>
      }
    >
      <View style={styles.section}>
        <AppText variant="label">Recette réalisée</AppText>
        {recipe ? <AppText variant="heading">{recipe.title}</AppText> : null}
        <View style={styles.buttons}>
          <View style={styles.button}>
            <Button
              label={recipe ? 'Changer' : 'Choisir'}
              icon={BookOpen}
              variant="secondary"
              onPress={() => setIsPickerOpen(true)}
            />
          </View>
          <View style={styles.button}>
            <Button
              label="Scanner"
              icon={QrCode}
              variant="secondary"
              onPress={() => navigation.navigate('QrScanner')}
            />
          </View>
        </View>
        {isSubmitted && !recipe ? (
          <AppText variant="caption" color="danger">
            Choisis la recette que tu as réalisée.
          </AppText>
        ) : null}
      </View>

      <PhotoField
        photo={photo}
        onChange={setPhoto}
        error={isSubmitted && !photo ? 'Ajoute une photo du plat.' : undefined}
      />
      <DateField label="Date" value={date} onChange={setDate} />

      <View style={styles.section}>
        <AppText variant="label">Note</AppText>
        <RatingStars value={rating ?? 0} onChange={setRating} size={30} />
        {isSubmitted && !rating ? (
          <AppText variant="caption" color="danger">
            Donne une note de 1 à 5.
          </AppText>
        ) : null}
      </View>
      <FormField
        label="Commentaire (facultatif)"
        value={comment}
        onChangeText={setComment}
        multiline
      />

      <RecipePickerModal
        isVisible={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={({ id }) => {
          setIsPickerOpen(false);
          navigation.setParams({ recipeId: id });
        }}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  buttons: { flexDirection: 'row', gap: spacing.sm },
  button: { flex: 1 },
});
