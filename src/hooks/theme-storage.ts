// Native platforms get a persistent `localStorage` backed by SQLite.
import 'expo-sqlite/localStorage/install';

export const storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | undefined =
  globalThis.localStorage;
