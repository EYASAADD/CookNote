import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { connectUserStores } from '@/store/userStores';

const openSession = (sessionUserId: string | null) =>
  useAuthStore.setState({ sessionUserId });
const favorites = () => useFavoritesStore.getState();

let disconnect: () => void;
beforeAll(() => {
  disconnect = connectUserStores();
});
afterAll(() => disconnect());

test('chaque compte retrouve ses propres favoris, et eux seuls', () => {
  openSession('user-1');
  favorites().toggleFavorite('r-001');
  favorites().toggleFavorite('r-002');
  favorites().toggleFavorite('r-002');
  expect(favorites().recipeIds).toEqual(['r-001']);

  openSession('user-2');
  expect(favorites().recipeIds).toEqual([]);
  favorites().toggleFavorite('r-009');

  openSession(null);
  expect(favorites().recipeIds).toEqual([]);

  openSession('user-1');
  expect(favorites().recipeIds).toEqual(['r-001']);
});
