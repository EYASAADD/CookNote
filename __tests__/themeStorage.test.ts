import { readThemeMode, writeThemeMode } from '@/store/storage';

describe('thème enregistré', () => {
  it("n'a pas de valeur tant que rien n'est choisi", () => {
    expect(readThemeMode('nouveau')).toBeNull();
  });

  it('est séparé pour chaque utilisateur', () => {
    writeThemeMode('user-1', 'dark');
    writeThemeMode('user-2', 'light');

    expect(readThemeMode('user-1')).toBe('dark');
    expect(readThemeMode('user-2')).toBe('light');
    expect(readThemeMode(null)).toBeNull();
  });
});
