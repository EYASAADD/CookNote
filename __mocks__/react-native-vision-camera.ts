/** Caméra simulée : Jest n'a pas accès au matériel. */
export const CommonResolutions = { FHD_4_3: { width: 1440, height: 1920 } };
export const Camera = () => null;
export const useCameraDevice = jest.fn(() => ({ id: 'back' }));
export const useCameraPermission = jest.fn(() => ({
  hasPermission: true,
  canRequestPermission: false,
  requestPermission: jest.fn(),
}));

const photoOutput = {
  capturePhotoToFile: jest.fn(async () => ({ filePath: '/cache/plat.jpg' })),
};
export const usePhotoOutput = () => photoOutput;
