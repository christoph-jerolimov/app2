import { Stack } from 'expo-router';

import { DrawerStack } from '@/components/drawer-stack';

// Keep the list page below a detail page that is opened directly, so "back" works.
export const unstable_settings = { anchor: 'index' };

export default function Layout() {
  return (
    <DrawerStack title="Tech docs">
      <Stack.Screen name="[slug]" options={{ title: '' }} />
    </DrawerStack>
  );
}
