import { CameraOff } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import {
  useCameraDevice,
  useCameraPermission,
  type CameraDevice,
} from 'react-native-vision-camera';
import { ActionMessage } from '@/components/molecules/ActionMessage';

interface CameraGateProps {
  children: (device: CameraDevice) => React.ReactNode;
}

/** N'affiche la caméra que si elle existe et que l'utilisateur l'a autorisée. */
export function CameraGate({ children }: CameraGateProps) {
  const device = useCameraDevice('back');
  const { hasPermission, canRequestPermission, requestPermission } =
    useCameraPermission();

  useEffect(() => {
    if (canRequestPermission) {
      requestPermission();
    }
  }, [canRequestPermission, requestPermission]);

  if (!hasPermission) {
    return (
      <ActionMessage
        icon={CameraOff}
        message="CookNote n'a pas accès à la caméra. Autorise-la dans les réglages pour prendre une photo ou scanner un QR code."
        actionLabel="Ouvrir les réglages"
        onAction={() => Linking.openSettings()}
      />
    );
  }
  if (!device) {
    return (
      <ActionMessage
        icon={CameraOff}
        message="Aucune caméra n'est disponible sur cet appareil."
      />
    );
  }
  return children(device);
}
