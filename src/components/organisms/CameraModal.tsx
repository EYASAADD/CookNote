import React from 'react';
import { Modal } from 'react-native';
import { AppLayout } from '@/components/templates/AppLayout';
import { CameraGate } from './CameraGate';
import { Header } from './Header';
import { PhotoCapture } from './PhotoCapture';

interface CameraModalProps {
  isVisible: boolean;
  onClose: () => void;
  onCapture: (photoUri: string) => void;
}

/** Caméra plein écran, utilisée par le formulaire de recette et le carnet. */
export function CameraModal({
  isVisible,
  onClose,
  onCapture,
}: CameraModalProps) {
  return (
    <Modal visible={isVisible} animationType="slide" onRequestClose={onClose}>
      <AppLayout
        scrollable={false}
        header={<Header title="Prendre une photo" onBack={onClose} />}
      >
        <CameraGate>
          {device => <PhotoCapture device={device} onCapture={onCapture} />}
        </CameraGate>
      </AppLayout>
    </Modal>
  );
}
