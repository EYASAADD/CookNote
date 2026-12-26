import { launchImageLibrary } from 'react-native-image-picker';

/** Ouvre la galerie. Renvoie null si l'utilisateur annule. */
export async function pickPhoto(): Promise<string | null> {
  const { didCancel, errorCode, assets } = await launchImageLibrary({
    mediaType: 'photo',
    maxWidth: 1600,
    maxHeight: 1600,
    quality: 0.8,
  });
  if (didCancel) {
    return null;
  }
  const uri = assets?.[0]?.uri;
  if (errorCode || !uri) {
    throw new Error(`Galerie indisponible : ${errorCode ?? 'aucune photo'}`);
  }
  return uri;
}
