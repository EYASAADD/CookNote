import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { useAuthStore } from '@/store/useAuthStore';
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
  useAuthStore.setState(useAuthStore.getInitialState(), true);
});

afterEach(async () => {
  await act(async () => renderer?.unmount());
  jest.useRealTimers();
});

describe('flux public / privé', () => {
  it('montre la connexion sans session', async () => {
    await renderApp();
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
