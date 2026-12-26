import { useIsFocused } from '@react-navigation/native';
import { QrCode } from 'lucide-react-native';
import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  CodeScanner,
  type TargetBarcodeFormat,
} from 'react-native-vision-camera-barcode-scanner';
import { AppText } from '@/components/atoms/AppText';
import { ActionMessage } from '@/components/molecules/ActionMessage';
import { StateMessage } from '@/components/molecules/StateMessage';
import { CameraGate } from '@/components/organisms/CameraGate';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import { useIsForeground } from '@/hooks/useIsForeground';
import { useRecipeScan } from '@/hooks/useRecipeScan';
import type { RootScreenProps } from '@/navigation/types';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

const FORMATS: TargetBarcodeFormat[] = ['qr-code'];

export function QrScannerScreen({ navigation }: RootScreenProps<'QrScanner'>) {
  const { colors } = useTheme();
  const isFocused = useIsFocused();
  const isForeground = useIsForeground();

  // Ferme la modale et donne la recette au formulaire resté ouvert dessous.
  const handleFound = useCallback(
    (recipeId: string) =>
      navigation.popTo('App', {
        screen: 'JournalTab',
        params: { screen: 'NewEntry', params: { recipeId } },
      }),
    [navigation],
  );
  const { state, handleCode, restart } = useRecipeScan(handleFound);

  return (
    <AppLayout
      scrollable={false}
      header={
        <Header title="Scanner un QR code" onBack={() => navigation.goBack()} />
      }
    >
      {state.step === 'checking' ? (
        <StateMessage kind="loading" message="Recherche de la recette…" />
      ) : null}
      {state.step === 'error' ? (
        <ActionMessage
          icon={QrCode}
          message={state.message}
          actionLabel="Scanner à nouveau"
          onAction={restart}
        />
      ) : null}
      {state.step === 'scanning' ? (
        <CameraGate>
          {() => (
            <View style={styles.fill}>
              <CodeScanner
                style={StyleSheet.absoluteFill}
                isActive={isFocused && isForeground}
                barcodeFormats={FORMATS}
                onBarcodeScanned={([code]) => {
                  if (code?.rawValue) {
                    handleCode(code.rawValue);
                  }
                }}
                onError={error => console.warn('Scan impossible', error)}
              />
              <View style={styles.overlay} pointerEvents="none">
                <View style={[styles.frame, { borderColor: colors.accent }]} />
                <View
                  style={[styles.hint, { backgroundColor: colors.surface }]}
                >
                  <AppText>Place le QR code dans le cadre.</AppText>
                </View>
              </View>
            </View>
          )}
        </CameraGate>
      ) : null}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
  },
  frame: {
    width: 240,
    height: 240,
    borderWidth: 4,
    borderRadius: radius.xl,
  },
  hint: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
});
