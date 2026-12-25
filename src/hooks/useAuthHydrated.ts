import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';

/** Vrai quand Zustand a fini de relire les comptes et la session dans MMKV. */
export function useAuthHydrated(): boolean {
  const [isHydrated, setIsHydrated] = useState(() =>
    useAuthStore.persist.hasHydrated(),
  );

  useEffect(() => {
    const unsubscribe = useAuthStore.persist.onFinishHydration(() =>
      setIsHydrated(true),
    );
    // La relecture a pu se terminer entre le premier rendu et cet effet.
    setIsHydrated(useAuthStore.persist.hasHydrated());
    return unsubscribe;
  }, []);

  return isHydrated;
}
