import { Plus } from 'lucide-react-native';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Button } from '@/components/atoms/Button';
import { EntryCard } from '@/components/molecules/EntryCard';
import { StateMessage } from '@/components/molecules/StateMessage';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import type { JournalScreenProps } from '@/navigation/types';
import { selectAverageRating, useJournalStore } from '@/store/useJournalStore';
import { spacing } from '@/theme/spacing';
import { formatQuantity } from '@/utils/scaleQuantity';

export function JournalScreen({ navigation }: JournalScreenProps<'Journal'>) {
  const entries = useJournalStore(state => state.entries);
  const average = useJournalStore(selectAverageRating);

  const openEntry = useCallback(
    (entryId: string) => navigation.navigate('EntryDetail', { entryId }),
    [navigation],
  );

  return (
    <AppLayout
      safeBottom={false}
      scrollable={false}
      header={
        <TabHeader
          title="Carnet"
          subtitle={
            average === null
              ? undefined
              : `Note moyenne : ${formatQuantity(average)} / 5`
          }
        />
      }
      footer={
        <Button
          label="Ajouter un plat"
          icon={Plus}
          onPress={() => navigation.navigate('NewEntry')}
        />
      }
    >
      <FlatList
        data={entries}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => (
          <EntryCard entry={item} onPress={openEntry} />
        )}
        contentContainerStyle={styles.content}
        ListEmptyComponent={
          <StateMessage
            kind="empty"
            message="Ton carnet est vide. Photographie ton premier plat."
          />
        }
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, padding: spacing.lg },
});
