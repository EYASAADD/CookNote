import { selectCurrentUser, useAuthStore } from '@/store/useAuthStore';

const lina = {
  name: ' Lina ',
  email: 'Lina@Example.com',
  password: 'motdepasse',
};
const auth = () => useAuthStore.getState();

beforeEach(() => {
  useAuthStore.setState(useAuthStore.getInitialState(), true);
});

describe('useAuthStore', () => {
  it('crée le compte et ouvre la session', async () => {
    await auth().signUp(lina);

    expect(auth().status).toBe('success');
    expect(selectCurrentUser(auth())).toMatchObject({
      name: 'Lina',
      email: 'lina@example.com',
    });
  });

  it('ne stocke jamais le mot de passe en clair', async () => {
    await auth().signUp(lina);
    expect(JSON.stringify(auth())).not.toContain(lina.password);
  });

  it('donne deux hashs différents au même mot de passe', async () => {
    await auth().signUp(lina);
    await auth().signUp({ ...lina, email: 'sam@example.com' });

    const [first, second] = auth().accounts;
    expect(first?.passwordHash).not.toBe(second?.passwordHash);
  });

  it('refuse un email déjà utilisé', async () => {
    await auth().signUp(lina);
    await auth().signUp({ ...lina, email: 'LINA@example.com ' });

    expect(auth().error).toBe('email-taken');
    expect(auth().accounts).toHaveLength(1);
  });

  it('donne la même erreur pour un email inconnu et un mauvais mot de passe', async () => {
    await auth().signUp(lina);
    auth().signOut();

    await auth().signIn({ email: lina.email, password: 'mauvais' });
    expect(auth().error).toBe('invalid-credentials');
    await auth().signIn({ email: 'x@example.com', password: lina.password });
    expect(auth().error).toBe('invalid-credentials');
    expect(auth().sessionUserId).toBeNull();
  });

  it('retrouve la session après un redémarrage', async () => {
    await auth().signUp(lina);
    const { sessionUserId } = auth();
    const saved = useAuthStore.persist.getOptions().storage?.getItem('auth');

    expect(await saved).toMatchObject({ state: { sessionUserId } });
  });
});
