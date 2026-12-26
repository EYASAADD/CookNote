import { ChefHat, Heart, NotebookPen, Star } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { StatCard } from '@/components/molecules/StatCard';
import { useProfileStats } from '@/hooks/useProfileStats';
import { spacing } from '@/theme/spacing';
import { formatQuantity } from '@/utils/scaleQuantity';

export function ProfileStats() {
  const { favorites, createdRecipes, cookedDishes, averageRating } =
    useProfileStats();

  return (
    <View style={styles.section}>
      <AppText variant="heading" accessibilityRole="header">
        Mes statistiques
      </AppText>
      <View style={styles.grid}>
        <StatCard icon={Heart} label="Favoris" value={String(favorites)} />
        <StatCard
          icon={NotebookPen}
          label="Recettes créées"
          value={String(createdRecipes)}
        />
        <StatCard
          icon={ChefHat}
          label="Plats réalisés"
          value={String(cookedDishes)}
        />
        <StatCard
          icon={Star}
          label="Note moyenne"
          value={
            averageRating === null
              ? 'Aucune'
              : `${formatQuantity(averageRating)} / 5`
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
});
