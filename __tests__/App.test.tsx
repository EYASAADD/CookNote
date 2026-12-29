import React from 'react';
import BootSplash from 'react-native-bootsplash';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { useAuthStore } from '@/store/useAuthStore';
import { useJournalStore } from '@/store/useJournalStore';
import { LaunchCover } from '@/components/organisms/LaunchCover';
import App from '../App';

let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

async function renderApp(): Promise<void> {
  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  // Laisse passer le délai simulé du repository.
  await act(() => jest.advanceTimersByTimeAsync(1000));
}

/** Vrai si un élément affiche ce texte ou porte cette description. */
function isShown(text: string): boolean {
  const matches = renderer?.root.findAll(
    ({ props }) => props.children === text || props.accessibilityLabel === text,
  );
  return (matches?.length ?? 0) > 0;
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.mocked(BootSplash.hide).mockClear();
  useAuthStore.setState(useAuthStore.getInitialState(), true);
});

afterEach(async () => {
  await act(async () => renderer?.unmount());
  jest.useRealTimers();
});

describe('flux public / privé', () => {
  it('montre la page de bienvenue sans session', async () => {
    await renderApp();
    expect(isShown('CookNote')).toBe(true);
    expect(isShown('Créer un compte')).toBe(true);
    expect(isShown('Se connecter')).toBe(true);
    expect(isShown('Ouvrir mon profil')).toBe(false);
  });

  it('montre les onglets et le catalogue avec une session', async () => {
    useAuthStore.setState({
      accounts: [
        {
          id: 'user-1',
          name: 'Lina',
          email: 'lina@example.com',
          passwordHash: '',
          passwordSalt: '',
        },
      ],
      sessionUserId: 'user-1',
    });
    await renderApp();
    expect(isShown('Se connecter')).toBe(false);
    expect(isShown('Ouvrir mon profil')).toBe(true);
    expect(isShown('Mes recettes')).toBe(true);
    expect(isShown('Recette du jour')).toBe(true);
    expect(isShown('Petit-déjeuner')).toBe(true);
  });
});

describe('écran de démarrage', () => {
  it('reste affiché tant que les données ne sont pas relues', async () => {
    const hydrated = jest
      .spyOn(useJournalStore.persist, 'hasHydrated')
      .mockReturnValue(false);
    await renderApp();
    expect(isShown('Se connecter')).toBe(false);
    expect(BootSplash.hide).not.toHaveBeenCalled();

    hydrated.mockRestore();
    await act(async () => {
      await useJournalStore.persist.rehydrate();
    });
    expect(isShown('Se connecter')).toBe(true);
    expect(BootSplash.hide).toHaveBeenCalledTimes(1);
  });

  it('laisse la place à l’app après l’image de lancement', async () => {
    await act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });
    const cover = renderer?.root.findByType(LaunchCover);
    expect(cover?.children).toHaveLength(1);
    // L'utilisateur ne doit pas attendre plus d'une seconde.
    await act(() => jest.advanceTimersByTimeAsync(1000));
    expect(cover?.children).toHaveLength(0);
  });
});
