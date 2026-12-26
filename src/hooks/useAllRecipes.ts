import { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useRecipesStore } from '@/store/useRecipesStore';

/** Recettes personnelles suivies du catalogue, chargé si besoin. */
export function useAllRecipes() {
  const { catalog, myRecipes, loadCatalog } = useRecipesStore(
    useShallow(state => ({
      catalog: state.catalog,
      myRecipes: state.myRecipes,
      loadCatalog: state.loadCatalog,
    })),
  );

  // Le catalogue est souvent déjà chargé par l'onglet Découvrir.
  useEffect(() => {
    if (catalog.status === 'idle') {
      loadCatalog();
    }
  }, [catalog.status, loadCatalog]);

  const recipes = useMemo(
    () => [...myRecipes, ...(catalog.data ?? [])],
    [myRecipes, catalog.data],
  );

  return { recipes, status: catalog.status, reload: loadCatalog };
}
