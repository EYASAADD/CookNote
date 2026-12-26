import { ImagePlus, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { RecipeImage } from '@/components/atoms/RecipeImage';
import { radius, spacing } from '@/theme/spacing';
import type { Category } from '@/types/recipe';
import { pickPhoto } from '@/utils/pickPhoto';

interface PhotoFieldProps {
  photo: string;
  category: Category;
  onChange: (photo: string) => void;
}

export function PhotoField({ photo, category, onChange }: PhotoFieldProps) {
  const [hasError, setHasError] = useState(false);

  const handlePick = async () => {
    setHasError(false);
    try {
      const uri = await pickPhoto();
      if (uri) {
        onChange(uri);
      }
    } catch {
      setHasError(true);
    }
  };

  return (
    <View style={styles.container}>
      <AppText variant="label">Photo</AppText>
      <RecipeImage
        recipe={{ image: photo, category, title: 'ta recette' }}
        iconSize={48}
        style={styles.preview}
      />
      <Button
        label={photo ? 'Changer la photo' : 'Choisir dans la galerie'}
        icon={ImagePlus}
        variant="secondary"
        onPress={handlePick}
      />
      {photo ? (
        <Button
          label="Retirer la photo"
          icon={Trash2}
          variant="ghost"
          onPress={() => onChange('')}
        />
      ) : null}
      {hasError ? (
        <AppText variant="caption" color="danger">
          La galerie n'a pas pu s'ouvrir. Réessaie.
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  preview: { width: '100%', height: 180, borderRadius: radius.lg },
});
