import React from 'react';
import { TextInput } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { useAuthStore } from '@/store/useAuthStore';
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
});
