import React, { useCallback, useMemo, useState } from 'react';
import { Alert, SectionList, StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { SegmentedControl } from '@/components/molecules/SegmentedControl';
import { ShoppingRowItem } from '@/components/molecules/ShoppingRowItem';
import { StateMessage } from '@/components/molecules/StateMessage';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import {
  selectShoppingProgress,
  useShoppingStore,
} from '@/store/useShoppingStore';
import { spacing } from '@/theme/spacing';
import type { ShoppingRow } from '@/types/shopping';
import { groupByRecipe, mergeIngredients } from '@/utils/shoppingSections';

const VIEWS = [
  { value: 'recipe', label: 'Par recette' },
  { value: 'merged', label: 'Tout regrouper' },
] as const;

type ShoppingView = (typeof VIEWS)[number]['value'];

export function ShoppingScreen() {
  const [view, setView] = useState<ShoppingView>('recipe');
  const items = useShoppingStore(state => state.items);
  const { bought, total } = useShoppingStore(
    useShallow(selectShoppingProgress),
  );
  const { setChecked, removeChecked, clear } = useShoppingStore(
    useShallow(state => ({
      setChecked: state.setChecked,
      removeChecked: state.removeChecked,
      clear: state.clear,
    })),
  );

  const sections = useMemo(() => {
    if (view === 'recipe') {
      return groupByRecipe(items);
    }
    return items.length > 0
      ? [
          {
            key: 'merged',
            title: 'Tous les ingrédients',
            data: mergeIngredients(items),
          },
        ]
      : [];
  }, [items, view]);

  const toggleRow = useCallback(
    ({ itemIds, isChecked }: ShoppingRow) => setChecked(itemIds, !isChecked),
    [setChecked],
  );

  const confirmClear = () =>
    Alert.alert(
      'Vider la liste ?',
      'Tous les articles seront supprimés, même ceux qui ne sont pas cochés.',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Tout vider', style: 'destructive', onPress: clear },
      ],
    );

  return (
    <AppLayout
      safeBottom={false}
      scrollable={false}
      header={
        <TabHeader
          title="Courses"
          subtitle={
            total > 0 ? `${bought} / ${total} articles achetés` : undefined
          }
        >
          <SegmentedControl segments={VIEWS} value={view} onChange={setView} />
        </TabHeader>
      }
      footer={
        total > 0 ? (
          <View style={styles.actions}>
            <View style={styles.action}>
              <Button
                label="Retirer cochés"
                variant="secondary"
                disabled={bought === 0}
                onPress={removeChecked}
              />
            </View>
            <View style={styles.action}>
              <Button
                label="Tout vider"
                variant="danger"
                onPress={confirmClear}
              />
            </View>
          </View>
        ) : null
      }
    >
      <SectionList
        sections={sections}
        keyExtractor={row => row.key}
        renderItem={({ item }) => (
          <ShoppingRowItem row={item} onToggle={toggleRow} />
        )}
        renderSectionHeader={({ section }) => (
          <AppText
            variant="heading"
            accessibilityRole="header"
            style={styles.sectionTitle}
          >
            {section.title}
          </AppText>
        )}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.content}
        ListEmptyComponent={
          <StateMessage
            kind="empty"
            message="Ta liste est vide. Ouvre une recette et ajoute ses ingrédients."
          />
        }
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.xs },
  actions: { flexDirection: 'row', gap: spacing.sm },
  action: { flex: 1 },
});
