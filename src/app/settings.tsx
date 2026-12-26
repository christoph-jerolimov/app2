import { useState } from 'react';
import { Switch, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { currentUser } from '@/data/demo';
import { setThemePreference, useThemePreference } from '@/hooks/theme-preference';
import { useColorScheme } from '@/hooks/use-color-scheme';

const toggles = [
  { id: 'orders', title: 'New order alerts', subtitle: 'Push notification for every order' },
  { id: 'stock', title: 'Low stock warnings', subtitle: 'When a product drops below 15 units' },
  { id: 'digest', title: 'Weekly digest', subtitle: 'Email summary every Monday' },
] as const;

type ToggleId = (typeof toggles)[number]['id'];

export default function SettingsScreen() {
  // Demo only: the switches are kept in memory and reset on reload.
  const [enabled, setEnabled] = useState<Record<ToggleId, boolean>>({
    orders: true,
    stock: true,
    digest: false,
  });

  const preference = useThemePreference();
  const dark = useColorScheme() === 'dark';

  return (
    <Screen>
      <Card title="Appearance">
        <View>
          <ListRow
            first
            title="Dark mode"
            subtitle={preference ? 'Saved on this device' : 'Following the device setting'}
            trailing={
              <Switch
                accessibilityLabel="Dark mode"
                value={dark}
                onValueChange={(value) => setThemePreference(value ? 'dark' : 'light')}
              />
            }
          />
        </View>
        {preference && (
          <Button label="Use device setting" variant="secondary" onPress={() => setThemePreference(null)} />
        )}
      </Card>

      <Card title="Account">
        <View>
          <ListRow first title="Name" trailing={<ThemedText type="small">{currentUser.name}</ThemedText>} />
          <ListRow title="Email" trailing={<ThemedText type="small">{currentUser.email}</ThemedText>} />
          <ListRow title="Plan" trailing={<ThemedText type="small">Business</ThemedText>} />
        </View>
      </Card>

      <Card title="Notifications">
        <View>
          {toggles.map((toggle, index) => (
            <ListRow
              key={toggle.id}
              first={index === 0}
              title={toggle.title}
              subtitle={toggle.subtitle}
              trailing={
                <Switch
                  accessibilityLabel={toggle.title}
                  value={enabled[toggle.id]}
                  onValueChange={(value) => setEnabled((prev) => ({ ...prev, [toggle.id]: value }))}
                />
              }
            />
          ))}
        </View>
      </Card>
    </Screen>
  );
}
