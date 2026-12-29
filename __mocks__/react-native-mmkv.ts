/** Version en mémoire de MMKV : le module natif n'existe pas dans Jest. */
export function createMMKV() {
  const values = new Map<string, string>();
  return {
    getString: (key: string) => values.get(key),
    set: (key: string, value: string) => {
      values.set(key, value);
    },
    getAllKeys: () => [...values.keys()],
    remove: (key: string) => values.delete(key),
  };
}
