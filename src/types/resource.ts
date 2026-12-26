import type { AsyncStatus } from './status';

export type RecipeError = 'not-found' | 'unexpected';

/** Une donnée chargée de façon asynchrone, avec l'état de son chargement. */
export interface Resource<T> {
  status: AsyncStatus;
  data: T | null;
  error: RecipeError | null;
}

export const IDLE_RESOURCE: Resource<never> = {
  status: 'idle',
  data: null,
  error: null,
};
