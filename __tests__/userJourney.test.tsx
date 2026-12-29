import { readFile } from '@dr.pogodin/react-native-fs';
import React from 'react';
import { Linking, TextInput } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import QRCode from 'react-native-qrcode-svg';
import { useCameraPermission } from 'react-native-vision-camera';
import { CodeScanner } from 'react-native-vision-camera-barcode-scanner';
import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { createRecipeExport } from '@/utils/recipeExport';
import App from '../App';

let renderer: ReactTestRenderer.ReactTestRenderer;

const wait = () => act(() => jest.advanceTimersByTimeAsync(1000));

const findShown = (text: string | RegExp) =>
  renderer.root.findAll(({ props }) =>
    [props.children, props.accessibilityLabel].some(
      value =>
        typeof value === 'string' &&
        (typeof text === 'string' ? value === text : text.test(value)),
    ),
  );
const isShown = (text: string | RegExp) => findShown(text).length > 0;

/** Appuie sur le dernier élément affiché : celui de l'écran au premier plan. */
async function press(label: string | RegExp): Promise<void> {
  const target = renderer.root
    .findAll(
      ({ props }) =>
        typeof props.onPress === 'function' &&
        [props.accessibilityLabel, props.label].some(
          value =>
            typeof value === 'string' &&
            (typeof label === 'string' ? value === label : label.test(value)),
        ),
    )
    .at(-1);
  if (!target) {
    throw new Error(`Élément introuvable : ${label}`);
  }
  await act(async () => target.props.onPress());
  await wait();
}

async function type(label: string, text: string): Promise<void> {
  const input = renderer.root
    .findAllByType(TextInput)
    .filter(({ props }) => props.accessibilityLabel === label)
    .at(-1);
  await act(async () => input?.props.onChangeText(text));
}

/** Simule la lecture d'un QR code par la caméra. */
async function scan(rawValue: string): Promise<void> {
  const scanner = renderer.root.findByType(CodeScanner);
  await act(async () => scanner.props.onBarcodeScanned([{ rawValue }]));
  await wait();
}

async function openScanner(): Promise<void> {
  await press('Carnet');
  await press('Ajouter un plat');
  await press('Scanner');
}

beforeEach(async () => {
  jest.useFakeTimers();
  useAuthStore.setState({
    accounts: [
      {
        id: 'journey',
        name: 'Lina',
        email: 'lina@example.com',
        passwordHash: '',
        passwordSalt: '',
      },
    ],
    sessionUserId: 'journey',
  });
  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await wait();
});

afterEach(async () => {
  await act(async () => renderer.unmount());
  jest.useRealTimers();
});

test('favori et liste de courses depuis une recette du catalogue', async () => {
  // La recette du jour : « Titre, 20 min · Facile »
  await press(/, \d+ min/);
  expect(isShown('Ingrédients')).toBe(true);

  await press('Ajouter aux favoris');
  expect(isShown('Retirer des favoris')).toBe(true);
  await press('Ajouter à ma liste de courses');

  await press('Mes recettes');
  expect(isShown(/^Aucun favori/)).toBe(false);

  await press('Courses');
  expect(isShown(/^0 \/ \d+ articles achetés$/)).toBe(true);
});

test('création d’une recette, avec validation', async () => {
  await press('Mes recettes');
  await press('Créer une recette');
  await press('Enregistrer');
  expect(isShown('Donne un titre à ta recette.')).toBe(true);
  expect(isShown('Ajoute au moins un ingrédient.')).toBe(true);

  await type('Titre', 'Salade de riz');
  await type('Durée (minutes)', '20');
  await type('Ingrédient 1', 'Riz');
  await type("Quantité de l'ingrédient 1", '150');
  await type('Étape 1', 'Cuire le riz.');
  await press('Enregistrer');

  expect(isShown('Salade de riz')).toBe(true);
  expect(isShown('Modifier la recette')).toBe(true);
  expect(isShown('Cuire le riz.')).toBe(true);

  await press('Partager la recette');
  expect(isShown(/importer ton fichier JSON/)).toBe(true);
});

test('le QR code partagé est relu par le scanner', async () => {
  await press(/, \d+ min/);
  await press('Partager la recette');
  const link: string = renderer.root.findByType(QRCode).props.value;
  expect(link).toMatch(/^cooknote:\/\/recipe\/r-\d{3}$/);
  expect(isShown(/importer ton fichier JSON/)).toBe(false);

  await press('Retour');
  expect(renderer.root.findAllByType(QRCode)).toHaveLength(0);

  await openScanner();
  await scan(link);
  expect(isShown('Nouvelle entrée')).toBe(true);
  expect(isShown('Scanner un QR code')).toBe(false);
});

describe('carnet', () => {
  it('scanne une recette, prend une photo et enregistre une entrée', async () => {
    await openScanner();
    await scan('cooknote://recipe/r-005');
    expect(isShown('Salade grecque')).toBe(true);
    expect(isShown('Scanner un QR code')).toBe(false);

    await press('Enregistrer');
    expect(isShown('Ajoute une photo du plat.')).toBe(true);
    expect(isShown('Donne une note de 1 à 5.')).toBe(true);

    await press('Caméra');
    await press('Prendre la photo');
    await press('Donner la note 4 sur 5');
    await press('Enregistrer');

    expect(isShown('Note moyenne : 4 / 5')).toBe(true);
    expect(useJournalStore.getState().entries).toMatchObject([
      { recipeId: 'r-005', recipeTitle: 'Salade grecque', rating: 4 },
    ]);
  });

  it('explique qu’un QR code est inconnu, puis permet de recommencer', async () => {
    await openScanner();
    await scan('cooknote://recipe/r-999');
    expect(isShown(/^Aucune recette ne correspond .*r-999/)).toBe(true);

    await press('Scanner à nouveau');
    await scan('https://example.com');
    expect(isShown("Ce QR code n'est pas une recette CookNote.")).toBe(true);
  });

  it('propose les réglages quand la caméra est refusée', async () => {
    const openSettings = jest
      .spyOn(Linking, 'openSettings')
      .mockResolvedValue(undefined);
    jest.mocked(useCameraPermission).mockReturnValue({
      status: 'denied',
      hasPermission: false,
      canRequestPermission: false,
      requestPermission: async () => false,
    });
    await openScanner();
    expect(isShown(/n'a pas accès à la caméra/)).toBe(true);
    await press('Ouvrir les réglages');
    expect(openSettings).toHaveBeenCalled();
  });
});

test('le profil affiche des statistiques toujours à jour', async () => {
  await act(async () => {
    useFavoritesStore.setState({ recipeIds: [] });
    useRecipesStore.setState({ myRecipes: [] });
    useJournalStore.setState({ entries: [] });
  });
  await press('Ouvrir mon profil');
  expect(isShown('Favoris : 0')).toBe(true);
  expect(isShown('Recettes créées : 0')).toBe(true);
  expect(isShown('Plats réalisés : 0')).toBe(true);
  expect(isShown('Note moyenne : Aucune')).toBe(true);

  const entry = {
    recipeId: 'r-001',
    recipeTitle: 'Pâtes au thon',
    photo: 'photos/plat.jpg',
    date: '2026-12-20T12:00:00.000Z',
    comment: '',
  };
  await act(async () => {
    useFavoritesStore.getState().toggleFavorite('r-001');
    useJournalStore.setState({
      entries: [
        { ...entry, id: 'a', rating: 4 },
        { ...entry, id: 'b', rating: 5 },
      ],
    });
  });
  expect(isShown('Favoris : 1')).toBe(true);
  expect(isShown('Plats réalisés : 2')).toBe(true);
  expect(isShown('Note moyenne : 4,5 / 5')).toBe(true);
});

test('l’import refuse un fichier étranger, puis ajoute les recettes', async () => {
  await act(async () => {
    useRecipesStore.setState({ myRecipes: [] });
  });
  await press('Ouvrir mon profil');

  jest.mocked(readFile).mockResolvedValueOnce('bonjour');
  await press('Importer des recettes');
  expect(isShown("Ce fichier n'est pas un export CookNote valide.")).toBe(true);

  const recipe = {
    id: 'u-import',
    title: 'Crêpes',
    category: 'dessert' as const,
    difficulty: 'facile' as const,
    durationMin: 20,
    servings: 4,
    image: '',
    ingredients: [{ name: 'Farine', quantity: 250, unit: 'g' }],
    steps: ['Cuire.'],
  };
  jest.mocked(readFile).mockResolvedValueOnce(createRecipeExport([recipe]));
  await press('Importer des recettes');
  expect(isShown('1 recette ajoutée.')).toBe(true);
  expect(isShown('Recettes créées : 1')).toBe(true);
});

test('la suppression du compte exige le bon mot de passe', async () => {
  jest
    .spyOn(useAuthStore.getState(), 'checkPassword')
    .mockImplementation(async password => password === 'motdepasse');
  await press('Ouvrir mon profil');
  await press('Supprimer mon compte');
  await press('Supprimer définitivement');
  expect(isShown('Indique ton mot de passe.')).toBe(true);

  await type('Mot de passe', 'mauvais');
  await press('Supprimer définitivement');
  expect(isShown('Mot de passe incorrect.')).toBe(true);
  expect(useAuthStore.getState().accounts).toHaveLength(1);

  await type('Mot de passe', 'motdepasse');
  await press('Supprimer définitivement');
  expect(useAuthStore.getState().accounts).toEqual([]);
  expect(isShown('Se connecter')).toBe(true);
});
