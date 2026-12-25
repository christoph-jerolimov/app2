import { usePathname, useRouter } from 'expo-router';
import {
  DrawerContentScrollView,
  DrawerItem,
  type DrawerContentComponentProps,
} from 'expo-router/drawer';
import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/dashboard/list-row';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { portalNav, primaryNav, secondaryNav, type NavItem } from '@/constants/navigation';
import { Spacing } from '@/constants/theme';
import { currentUser } from '@/data/demo';
import { useTheme } from '@/hooks/use-theme';

/** Drawer menu: the bottom-navigation destinations plus the ones that only live here. */
export function AppDrawerContent(props: DrawerContentComponentProps) {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const renderItem = (item: NavItem) => (
    <DrawerItem
      key={item.name}
      label={item.title}
      // Detail pages such as /catalog/orders-service keep their section highlighted.
      focused={pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))}
      activeTintColor={theme.text}
      inactiveTintColor={theme.textSecondary}
      activeBackgroundColor={theme.backgroundSelected}
      icon={({ color, size }) => <Icon name={item.icon} size={size} color={color} />}
      onPress={() => {
        props.navigation.closeDrawer();
        router.navigate(item.href);
      }}
    />
  );

  const section = (label: string, items: NavItem[]) => (
    <View key={label}>
      <View style={[styles.divider, { backgroundColor: theme.border }]} />
      <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
        {label}
      </ThemedText>
      {items.map(renderItem)}
    </View>
  );

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.header}>
        <Avatar name={currentUser.name} />
        <View style={styles.headerText}>
          <ThemedText type="smallBold">{currentUser.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
            {currentUser.email}
          </ThemedText>
        </View>
      </View>

      {primaryNav.map(renderItem)}

      {section('Developer portal', portalNav)}
      {section('More', secondaryNav)}
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  headerText: {
    flex: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: Spacing.two,
    marginHorizontal: Spacing.three,
  },
  sectionLabel: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
});
