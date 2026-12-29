import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { AppText } from '@/components/atoms/AppText';
import { AppLayout } from '@/components/templates/AppLayout';
import { qrColors } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import type { Recipe } from '@/types/recipe';
import { createRecipeLink } from '@/utils/recipeLink';
import { Header } from './Header';

interface ShareRecipeModalProps {
  recipe: Recipe;
  /** Une recette personnelle est inconnue des comptes qui ne l'ont pas importée. */
  isMine: boolean;
  isVisible: boolean;
  onClose: () => void;
}

export function ShareRecipeModal({
  recipe,
  isMine,
  isVisible,
  onClose,
}: ShareRecipeModalProps) {
  return (
    <Modal visible={isVisible} animationType="slide" onRequestClose={onClose}>
      <AppLayout
        header={<Header title="Partager la recette" onBack={onClose} />}
      >
        <View style={styles.content}>
          <AppText variant="title" style={styles.centered}>
            {recipe.title}
          </AppText>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={`QR code de la recette ${recipe.title}`}
            style={styles.code}
          >
            <QRCode
              value={createRecipeLink(recipe.id)}
              size={240}
              color={qrColors.code}
              backgroundColor={qrColors.background}
            />
          </View>
          <AppText color="textMuted" style={styles.centered}>
            Pour le lire : Carnet, Ajouter un plat, puis Scanner.
          </AppText>
          {isMine ? (
            <AppText
              variant="caption"
              color="textMuted"
              style={styles.centered}
            >
              Cette recette ne fait pas partie du catalogue : pour lire son
              code, l'autre personne doit d'abord importer ton fichier JSON
              (Profil).
            </AppText>
          ) : null}
        </View>
      </AppLayout>
    </Modal>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.xl,
  },
  centered: { textAlign: 'center' },
  // La marge blanche autour du code est nécessaire à sa lecture.
  code: {
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: qrColors.background,
  },
});
