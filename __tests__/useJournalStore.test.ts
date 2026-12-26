import { unlink } from '@dr.pogodin/react-native-fs';
import { selectAverageRating, useJournalStore } from '@/store/useJournalStore';
import type { JournalEntryInput } from '@/types/journal';
import { createRecipeLink, parseRecipeLink } from '@/utils/recipeLink';

const entry: JournalEntryInput = {
  recipeId: 'r-001',
  recipeTitle: 'Pâtes au thon',
  photo: 'file:///cache/plat.jpg',
  date: '2026-12-20T12:00:00.000Z',
  rating: 4,
  comment: '',
};
const store = () => useJournalStore.getState();

beforeEach(() => useJournalStore.setState({ entries: [] }));

describe('useJournalStore', () => {
  it('trie les entrées de la plus récente à la plus ancienne', async () => {
    await store().addEntry(entry);
    await store().addEntry({ ...entry, date: '2026-12-01T12:00:00.000Z' });
    await store().addEntry({ ...entry, date: '2026-12-25T12:00:00.000Z' });

    expect(store().entries.map(({ date }) => date.slice(8, 10))).toEqual([
      '25',
      '20',
      '01',
    ]);
  });

  it('calcule la note moyenne', async () => {
    expect(selectAverageRating(store())).toBeNull();
    await store().addEntry(entry);
    await store().addEntry({ ...entry, rating: 5 });
    await store().addEntry({ ...entry, rating: 5 });
    expect(selectAverageRating(store())).toBe(4.7);
  });

  it('garde la photo dans les documents, puis la supprime avec l’entrée', async () => {
    await store().addEntry(entry);
    const [saved] = store().entries;
    expect(saved?.photo).toMatch(/^photos\//);

    store().deleteEntry(saved?.id ?? '');
    expect(store().entries).toEqual([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(unlink).toHaveBeenCalledWith(`/documents/${saved?.photo}`);
  });
});

describe('lien de recette', () => {
  it('relit le lien qu’il a créé', () => {
    expect(parseRecipeLink(createRecipeLink('r-001'))).toBe('r-001');
  });

  it.each([
    'https://example.com/recipe/r-001',
    'cooknote://recipe/',
    'cooknote://recipe/../x',
    'r-001',
  ])('refuse « %s »', text => {
    expect(parseRecipeLink(text)).toBeNull();
  });
});
