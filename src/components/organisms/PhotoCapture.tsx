import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Camera,
  CommonResolutions,
  usePhotoOutput,
  type CameraDevice,
} from 'react-native-vision-camera';
import { AppText } from '@/components/atoms/AppText';
import { useIsForeground } from '@/hooks/useIsForeground';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface PhotoCaptureProps {
  device: CameraDevice;
  onCapture: (photoUri: string) => void;
}

export function PhotoCapture({ device, onCapture }: PhotoCaptureProps) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const isForeground = useIsForeground();
  const [isCapturing, setIsCapturing] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const photoOutput = usePhotoOutput({
    containerFormat: 'jpeg',
    targetResolution: CommonResolutions.FHD_4_3,
    quality: 0.85,
  });
  const outputs = useMemo(() => [photoOutput], [photoOutput]);

  const handleCapture = async () => {
    setIsCapturing(true);
    setHasFailed(false);
    try {
      const { filePath } = await photoOutput.capturePhotoToFile(
        { flashMode: 'off' },
        {},
      );
      onCapture(`file://${filePath}`);
    } catch {
      setHasFailed(true);
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isForeground}
        outputs={outputs}
        resizeMode="cover"
        enableNativeTapToFocusGesture
        onError={() => setHasFailed(true)}
      />
      <View style={[styles.controls, { paddingBottom: spacing.xl + bottom }]}>
        {hasFailed ? (
          <View style={[styles.error, { backgroundColor: colors.surface }]}>
            <AppText color="danger">
              La photo n'a pas pu être prise. Réessaie.
            </AppText>
          </View>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Prendre la photo"
          accessibilityState={{ disabled: isCapturing, busy: isCapturing }}
          disabled={isCapturing}
          onPress={handleCapture}
          style={[styles.shutter, { backgroundColor: colors.accent }]}
        >
          {isCapturing ? <ActivityIndicator color={colors.onAccent} /> : null}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  controls: { alignItems: 'center', gap: spacing.lg },
  error: { padding: spacing.md, borderRadius: spacing.md },
  shutter: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 38,
    borderWidth: 5,
    borderColor: '#FFFFFF',
  },
});
