import { useColorScheme as useDeviceColorScheme } from 'react-native';

import { useThemePreference } from './theme-preference';

/** The color scheme to render: the user's choice from Settings, else the device setting. */
export function useColorScheme() {
  const device = useDeviceColorScheme();
  return useThemePreference() ?? device;
}
