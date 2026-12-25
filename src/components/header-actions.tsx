import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Spacing, StatusColors } from '@/constants/theme';
import { useUnreadCount } from '@/data/notifications';
import { useTheme } from '@/hooks/use-theme';

/** Header shortcuts to search and notifications, with an unread badge. */
export function HeaderActions() {
  const theme = useTheme();
  const router = useRouter();
  const unread = useUnreadCount();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.navigate('/search')}
        accessibilityRole="button"
        accessibilityLabel="Search"
        hitSlop={6}
        style={styles.button}>
        <Icon name="search" color={theme.text} />
      </Pressable>
      <Pressable
        onPress={() => router.navigate('/notifications')}
        accessibilityRole="button"
        accessibilityLabel={`Notifications, ${unread} unread`}
        hitSlop={6}
        style={styles.button}>
        <Icon name="notifications" color={theme.text} />
        {unread > 0 && (
          <View style={styles.badge}>
            <ThemedText style={styles.badgeText}>{unread}</ThemedText>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginRight: Spacing.three,
  },
  button: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: StatusColors.critical,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    lineHeight: 14,
    fontWeight: 700,
  },
});
