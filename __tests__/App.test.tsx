import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { useAuthStore } from '@/store/useAuthStore';
import App from '../App';

async function renderApp(): Promise<string> {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  const output = JSON.stringify(renderer?.toJSON());
  await act(async () => renderer?.unmount());
  return output;
}

beforeEach(() => {
  useAuthStore.setState(useAuthStore.getInitialState(), true);
});

describe('flux public / privé', () => {
  it('montre la connexion sans session', async () => {
    const output = await renderApp();
    expect(output).toContain('Se connecter');
    expect(output).not.toContain('Ouvrir mon profil');
  });

  it('montre les onglets avec une session', async () => {
    await useAuthStore.getState().signUp({
      name: 'Lina',
      email: 'lina@example.com',
      password: 'motdepasse',
    });
    const output = await renderApp();
    expect(output).toContain('Ouvrir mon profil');
    expect(output).toContain('Mes recettes');
    expect(output).not.toContain('Se connecter');
  });
});
