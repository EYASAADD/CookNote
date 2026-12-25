import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { USER_STORES } from '@/store/userStores';

const STORES = [useAuthStore, ...Object.values(USER_STORES)];

const areHydrated = () => STORES.every(store => store.persist.hasHydrated());

/** Vrai quand la session et les données de l'utilisateur sont relues. */
export function useStoresHydrated(): boolean {
  const [isHydrated, setIsHydrated] = useState(areHydrated);

  useEffect(() => {
    // Une fois l'app affichée, un changement de compte ne doit pas la masquer.
    const update = () => setIsHydrated(current => current || areHydrated());
    const unsubscribers = STORES.map(store =>
      store.persist.onFinishHydration(update),
    );
    // La relecture a pu se terminer entre le premier rendu et cet effet.
    update();
    return () => unsubscribers.forEach(unsubscribe => unsubscribe());
  }, []);

  return isHydrated;
}
