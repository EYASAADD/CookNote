import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';

test("l'application s'affiche sans erreur", async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  expect(JSON.stringify(renderer?.toJSON())).toContain('CookNote');
});
