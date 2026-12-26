import React, { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { RecipeImage } from '@/components/atoms/RecipeImage';
import { SearchBar } from '@/components/molecules/SearchBar';
import { StateMessage } from '@/components/molecules/StateMessage';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAllRecipes } from '@/hooks/useAllRecipes';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types/recipe';
import { normalizeText } from '@/utils/normalizeText';
import { Header } from './Header';

interface RecipePickerModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (recipe: Recipe) => void;
}

export function RecipePickerModal({
  isVisible,
  onClose,
  onSelect,
}: RecipePickerModalProps) {
  const { colors } = useTheme();
  const { recipes, status, reload } = useAllRecipes();
  const [text, setText] = useState('');
  const results = useMemo(() => {
    const query = normalizeText(text);
    return recipes.filter(({ title }) => normalizeText(title).includes(query));
  }, [recipes, text]);

  const renderEmpty = () => {
    if (status === 'error') {
      return (
        <StateMessage
          kind="error"
          message="Impossible de charger les recettes."
          onRetry={reload}
        />
      );
    }
    return status === 'success' ? (
      <StateMessage kind="empty" message="Aucune recette avec ce nom." />
    ) : (
      <StateMessage kind="loading" />
    );
  };

  return (
    <Modal visible={isVisible} animationType="slide" onRequestClose={onClose}>
      <AppLayout
        scrollable={false}
        header={
          <Header title="Choisir une recette" onBack={onClose}>
            <SearchBar value={text} onChangeText={setText} />
          </Header>
        }
      >
        <FlatList
          data={results}
          keyExtractor={({ id }) => id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
          ListEmptyComponent={renderEmpty()}
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={item.title}
              onPress={() => onSelect(item)}
              style={[styles.row, { borderBottomColor: colors.border }]}
            >
              <RecipeImage recipe={item} iconSize={24} style={styles.image} />
              <AppText variant="label" style={styles.title}>
                {item.title}
              </AppText>
            </Pressable>
          )}
        />
      </AppLayout>
    </Modal>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  image: { width: 56, height: 56, borderRadius: radius.sm },
  title: { flex: 1 },
});
