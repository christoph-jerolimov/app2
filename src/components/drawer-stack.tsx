import { Stack } from 'expo-router';
import { DrawerToggleButton } from 'expo-router/drawer';
import type { PropsWithChildren } from 'react';

import { HeaderActions } from '@/components/header-actions';
import { useTheme } from '@/hooks/use-theme';

/**
 * Stack for a drawer section with a list page (`index`) and detail pages.
 * The list shows the drawer menu button, detail pages show a back button.
 */
export function DrawerStack({ title, children }: PropsWithChildren<{ title: string }>) {
  const theme = useTheme();

  return (
    <Stack screenOptions={{ headerRight: () => <HeaderActions /> }}>
      <Stack.Screen
        name="index"
        options={{ title, headerLeft: () => <DrawerToggleButton tintColor={theme.text} /> }}
      />
      {children}
    </Stack>
  );
}
