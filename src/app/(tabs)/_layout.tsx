import { DrawerToggleButton } from 'expo-router/drawer';
import { Tabs } from 'expo-router/js-tabs';
import { DrawerActions } from 'expo-router/react-navigation';

import { HeaderActions } from '@/components/header-actions';
import { Icon } from '@/components/icon';
import { primaryNav } from '@/constants/navigation';
import { useTheme } from '@/hooks/use-theme';

export default function TabLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.textSecondary,
        headerLeft: () => <DrawerToggleButton tintColor={theme.text} />,
        headerRight: () => <HeaderActions />,
      }}>
      {primaryNav.map((item) => (
        <Tabs.Screen
          key={item.name}
          name={item.name}
          options={{
            title: item.title,
            tabBarIcon: ({ color, size }) => <Icon name={item.icon} size={size} color={color} />,
          }}
        />
      ))}
      {/* "More" is not a destination: it opens the drawer menu with the remaining items. */}
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarAccessibilityLabel: 'More navigation items',
          tabBarIcon: ({ color, size }) => <Icon name="more" size={size} color={color} />,
        }}
        listeners={({ navigation }) => ({
          tabPress: (event) => {
            event.preventDefault();
            navigation.dispatch(DrawerActions.openDrawer());
          },
        })}
      />
    </Tabs>
  );
}
