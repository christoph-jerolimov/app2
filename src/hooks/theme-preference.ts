import { useSyncExternalStore } from 'react';
import { Appearance, Platform } from 'react-native';

import { storage } from './theme-storage';

/** `null` follows the device setting. */
export type ThemePreference = 'light' | 'dark' | null;

const storageKey = 'theme-preference';
const listeners = new Set<() => void>();

function read(): ThemePreference {
  const stored = storage?.getItem(storageKey);
  return stored === 'light' || stored === 'dark' ? stored : null;
}

/** Makes native UI (status bar, keyboard, system controls) follow the preference as well. */
function applyToNative(value: ThemePreference) {
  if (Platform.OS !== 'web') Appearance.setColorScheme(value ?? 'unspecified');
}

let preference = read();
applyToNative(preference);

export function setThemePreference(value: ThemePreference) {
  preference = value;
  if (value) storage?.setItem(storageKey, value);
  else storage?.removeItem(storageKey);
  applyToNative(value);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The saved preference. During web hydration it reads as `null`, like on the server. */
export function useThemePreference() {
  return useSyncExternalStore(subscribe, () => preference, () => null);
}
