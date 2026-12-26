import { Camera, ImagePlus, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { pickPhoto } from '@/utils/pickPhoto';
import { getRecipeImage } from '@/utils/recipeImages';
import { CameraModal } from './CameraModal';

interface PhotoFieldProps {
  photo: string;
  onChange: (photo: string) => void;
  error?: string;
}

/** Photo prise avec la caméra ou choisie dans la galerie. */
export function PhotoField({ photo, onChange, error }: PhotoFieldProps) {
  const { colors } = useTheme();
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [hasGalleryError, setHasGalleryError] = useState(false);
  const source = getRecipeImage(photo);
  const message = hasGalleryError
    ? "La galerie n'a pas pu s'ouvrir. Réessaie."
    : error;

  const handlePick = async () => {
    setHasGalleryError(false);
    try {
      const uri = await pickPhoto();
      if (uri) {
        onChange(uri);
      }
    } catch {
      setHasGalleryError(true);
    }
  };

  const handleCapture = (uri: string) => {
    setIsCameraOpen(false);
    onChange(uri);
  };

  return (
    <View style={styles.container}>
      <AppText variant="label">Photo</AppText>
      {source ? (
        <Image
          source={source}
          accessibilityLabel="Photo choisie"
          style={[styles.preview, { backgroundColor: colors.tint }]}
        />
      ) : null}
      <View style={styles.buttons}>
        <View style={styles.button}>
          <Button
            label="Caméra"
            icon={Camera}
            variant="secondary"
            onPress={() => setIsCameraOpen(true)}
          />
        </View>
        <View style={styles.button}>
          <Button
            label="Galerie"
            icon={ImagePlus}
            variant="secondary"
            onPress={handlePick}
          />
        </View>
      </View>
      {source ? (
        <Button
          label="Retirer la photo"
          icon={Trash2}
          variant="ghost"
          onPress={() => onChange('')}
        />
      ) : null}
      {message ? (
        <AppText variant="caption" color="danger">
          {message}
        </AppText>
      ) : null}
      <CameraModal
        isVisible={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCapture}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  preview: { width: '100%', height: 200, borderRadius: radius.lg },
  buttons: { flexDirection: 'row', gap: spacing.sm },
  button: { flex: 1 },
});
