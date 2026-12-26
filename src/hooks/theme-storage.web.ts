// The browser has `localStorage` built in. It is missing while the app is rendered on the
// server or at build time, so the SQLite-backed version must not be imported here.
export const storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | undefined =
  typeof localStorage === 'undefined' ? undefined : localStorage;
