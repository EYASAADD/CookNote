import { Clock, Heart, Moon, ShoppingBag, Sun } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import { Chip } from '@/components/atoms/Chip';
import { IconButton } from '@/components/atoms/IconButton';
import { FormField } from '@/components/molecules/FormField';
import { RatingStars } from '@/components/molecules/RatingStars';
import { SearchBar } from '@/components/molecules/SearchBar';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

const FILTERS = ['Toutes', 'Facile', 'Moyen'] as const;

/** Écran provisoire : remplacé par la navigation à l'étape suivante. */
export function DesignSystemScreen() {
  const { mode, toggleMode } = useTheme();
  const [search, setSearch] = useState('');
  const [password, setPassword] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Toutes');
  const [rating, setRating] = useState(4);
  const [isFavorite, setIsFavorite] = useState(true);

  return (
    <AppLayout
      header={
        <Header
          title="CookNote"
          subtitle="On cuisine quoi aujourd'hui ?"
          right={
            <IconButton
              icon={mode === 'dark' ? Sun : Moon}
              accessibilityLabel="Changer de thème"
              onPress={toggleMode}
            />
          }
        >
          <SearchBar value={search} onChangeText={setSearch} />
        </Header>
      }
    >
      <View style={styles.row}>
        {FILTERS.map(item => (
          <Chip
            key={item}
            label={item}
            selected={item === filter}
            onPress={() => setFilter(item)}
          />
        ))}
      </View>
      <AppText variant="heading">Pâtes au thon</AppText>
      <View style={styles.row}>
        <Badge label="20 min" icon={Clock} />
        <Badge label="Facile" />
        <IconButton
          icon={Heart}
          accessibilityLabel="Favori"
          active={isFavorite}
          onPress={() => setIsFavorite(value => !value)}
        />
      </View>
      <RatingStars value={rating} onChange={setRating} size={26} />
      <FormField
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
        isPassword
        error={
          password.length > 0 && password.length < 8
            ? 'Au moins 8 caractères'
            : undefined
        }
      />
      <Button
        label="Ajouter à ma liste de courses"
        icon={ShoppingBag}
        onPress={() => setIsFavorite(true)}
      />
      <StateMessage
        kind="error"
        message="Impossible de charger les recettes."
        onRetry={() => setRating(5)}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
