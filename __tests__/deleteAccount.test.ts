import { unlink } from '@dr.pogodin/react-native-fs';
import { deleteAccount } from '@/store/deleteAccount';
import { readThemeMode, writeThemeMode } from '@/store/storage';
import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useJournalStore } from '@/store/useJournalStore';
import { connectUserStores } from '@/store/userStores';

const auth = () => useAuthStore.getState();
const saved = (key: string) =>
  useFavoritesStore.persist.getOptions().storage?.getItem(key);

let disconnect: () => void;
beforeAll(() => {
  disconnect = connectUserStores();
});
afterAll(() => disconnect());

async function createUser(email: string): Promise<string> {
  await auth().signUp({ name: 'Test', email, password: 'motdepasse' });
  const id = auth().sessionUserId ?? '';
  useFavoritesStore.getState().toggleFavorite('r-001');
  writeThemeMode(id, 'dark');
  return id;
}

test('supprime le compte connecté et ses données, sans toucher aux autres', async () => {
  const samId = await createUser('sam@example.com');
  const linaId = await createUser('lina@example.com');
  await useJournalStore.getState().addEntry({
    recipeId: 'r-001',
    recipeTitle: 'Pâtes au thon',
    photo: 'file:///cache/plat.jpg',
    date: '2026-12-20T12:00:00.000Z',
    rating: 4,
    comment: '',
  });
  const photo = useJournalStore.getState().entries[0]?.photo;

  await expect(deleteAccount('mauvais')).resolves.toBe(false);
  expect(auth().sessionUserId).toBe(linaId);
  expect(auth().accounts).toHaveLength(2);
  expect(saved(`favorites:${linaId}`)).not.toBeNull();
  expect(unlink).not.toHaveBeenCalled();

  await expect(deleteAccount('motdepasse')).resolves.toBe(true);
  expect(auth().sessionUserId).toBeNull();
  expect(auth().accounts.map(({ id }) => id)).toEqual([samId]);
  expect(saved(`favorites:${linaId}`)).toBeNull();
  expect(saved(`journal:${linaId}`)).toBeNull();
  expect(readThemeMode(linaId)).toBeNull();
  expect(unlink).toHaveBeenCalledWith(`/documents/${photo}`);
  expect(useJournalStore.getState().entries).toEqual([]);

  expect(readThemeMode(samId)).toBe('dark');
  await auth().signIn({ email: 'sam@example.com', password: 'motdepasse' });
  expect(useFavoritesStore.getState().recipeIds).toEqual(['r-001']);
});
