import { Trash2 } from 'lucide-react-native';
import React from 'react';
import { Alert, Image, StyleSheet } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { RatingStars } from '@/components/molecules/RatingStars';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { JournalScreenProps } from '@/navigation/types';
import { useJournalStore } from '@/store/useJournalStore';
import { radius } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { formatDate } from '@/utils/formatDate';
import { getRecipeImage } from '@/utils/recipeImages';

export function EntryDetailScreen({
  navigation,
  route,
}: JournalScreenProps<'EntryDetail'>) {
  const { colors } = useTheme();
  const entry = useJournalStore(state =>
    state.entries.find(({ id }) => id === route.params.entryId),
  );
  const deleteEntry = useJournalStore(state => state.deleteEntry);

  if (!entry) {
    return (
      <AppLayout
        safeBottom={false}
        header={
          <Header title="Plat réalisé" onBack={() => navigation.goBack()} />
        }
      >
        <StateMessage kind="empty" message="Cette entrée n'existe plus." />
      </AppLayout>
    );
  }

  const confirmDelete = () =>
    Alert.alert(
      'Supprimer cette entrée ?',
      'La photo et le commentaire seront supprimés.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            navigation.goBack();
            deleteEntry(entry.id);
          },
        },
      ],
    );

  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header
          title={entry.recipeTitle}
          subtitle={formatDate(entry.date)}
          onBack={() => navigation.goBack()}
        />
      }
    >
      <Image
        source={getRecipeImage(entry.photo) ?? undefined}
        accessibilityLabel={`Photo du plat : ${entry.recipeTitle}`}
        style={[styles.photo, { backgroundColor: colors.tint }]}
      />
      <RatingStars value={entry.rating} size={28} />
      {entry.comment ? <AppText>{entry.comment}</AppText> : null}
      <Button
        label="Supprimer l'entrée"
        icon={Trash2}
        variant="danger"
        onPress={confirmDelete}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', aspectRatio: 4 / 3, borderRadius: radius.lg },
});
