import { randomUUID } from 'react-native-quick-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AsyncStatus } from '@/types/status';
import type { Account, SignInInput, SignUpInput, User } from '@/types/user';
import { createSalt, hashPassword } from '@/utils/password';
import { normalizeEmail } from '@/utils/validators';
import { createPersistStorage } from './storage';

export type AuthError = 'email-taken' | 'invalid-credentials' | 'unexpected';

interface AuthState {
  accounts: Account[];
  sessionUserId: string | null;
  status: AsyncStatus;
  error: AuthError | null;
}

interface AuthActions {
  signUp: (input: SignUpInput) => Promise<void>;
  signIn: (input: SignInInput) => Promise<void>;
  signOut: () => void;
  /** Vérifie le mot de passe du compte connecté. */
  checkPassword: (password: string) => Promise<boolean>;
  /** Retire le compte et ferme sa session. Voir deleteAccount pour ses données. */
  removeAccount: (id: string) => void;
  clearError: () => void;
}

type PersistedAuth = Pick<AuthState, 'accounts' | 'sessionUserId'>;

async function hasPassword(
  account: Account,
  password: string,
): Promise<boolean> {
  const hash = await hashPassword(password, account.passwordSalt);
  return hash === account.passwordHash;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      accounts: [],
      sessionUserId: null,
      status: 'idle',
      error: null,

      signUp: async input => {
        if (get().status === 'loading') {
          return;
        }
        const email = normalizeEmail(input.email);
        if (get().accounts.some(account => account.email === email)) {
          set({ status: 'error', error: 'email-taken' });
          return;
        }
        set({ status: 'loading', error: null });
        try {
          const passwordSalt = createSalt();
          const account: Account = {
            id: randomUUID(),
            name: input.name.trim(),
            email,
            passwordSalt,
            passwordHash: await hashPassword(input.password, passwordSalt),
          };
          set(state => ({
            accounts: [...state.accounts, account],
            sessionUserId: account.id,
            status: 'success',
          }));
        } catch {
          set({ status: 'error', error: 'unexpected' });
        }
      },

      signIn: async input => {
        if (get().status === 'loading') {
          return;
        }
        set({ status: 'loading', error: null });
        try {
          const email = normalizeEmail(input.email);
          const account = get().accounts.find(item => item.email === email);
          const isValid =
            account !== undefined &&
            (await hasPassword(account, input.password));

          // Même message dans les deux cas : on ne révèle pas si l'email existe.
          if (!isValid) {
            set({ status: 'error', error: 'invalid-credentials' });
            return;
          }
          set({ sessionUserId: account.id, status: 'success' });
        } catch {
          set({ status: 'error', error: 'unexpected' });
        }
      },

      signOut: () => set({ sessionUserId: null, status: 'idle', error: null }),

      checkPassword: async password => {
        const { accounts, sessionUserId } = get();
        const account = accounts.find(({ id }) => id === sessionUserId);
        return account !== undefined && hasPassword(account, password);
      },

      removeAccount: id =>
        set(state => ({
          accounts: state.accounts.filter(account => account.id !== id),
          sessionUserId:
            state.sessionUserId === id ? null : state.sessionUserId,
          status: 'idle',
          error: null,
        })),

      clearError: () => set({ status: 'idle', error: null }),
    }),
    {
      name: 'auth',
      storage: createPersistStorage<PersistedAuth>(),
      // status et error décrivent une action en cours : on ne les garde pas.
      partialize: ({ accounts, sessionUserId }) => ({
        accounts,
        sessionUserId,
      }),
    },
  ),
);

export function selectCurrentUser(state: AuthState): User | null {
  return state.accounts.find(({ id }) => id === state.sessionUserId) ?? null;
}
