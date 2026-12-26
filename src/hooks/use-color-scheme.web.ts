import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

import { useThemePreference } from './theme-preference';

function subscribe(onStoreChange: () => void) {
  const subscription = Appearance.addChangeListener(onStoreChange);
  return () => subscription.remove();
}

/** The color scheme to render: the user's choice from Settings, else the browser setting. */
export function useColorScheme() {
  // Match the server's fallback during hydration before reading the browser's color scheme.
  const device = useSyncExternalStore(subscribe, Appearance.getColorScheme, () => 'light');
  return useThemePreference() ?? device;
}
