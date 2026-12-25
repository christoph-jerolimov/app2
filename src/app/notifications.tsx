import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { EmptyState } from '@/components/empty-state';
import { Icon, type IconName } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { FilterGroup } from '@/components/ui/chips';
import { Spacing, StatusColors } from '@/constants/theme';
import {
  markAllRead,
  severities,
  severityTone,
  toggleRead,
  topics,
  useNotifications,
  type Severity,
  type Topic,
} from '@/data/notifications';
import { useTheme } from '@/hooks/use-theme';

const statuses = ['Unread', 'Read'] as const;
type Status = (typeof statuses)[number];

const severityIcon: Record<Severity, IconName> = {
  Info: 'info',
  Success: 'success',
  Warning: 'warning',
  Critical: 'critical',
};

export default function NotificationsScreen() {
  const theme = useTheme();
  const notifications = useNotifications();
  const [status, setStatus] = useState<Status | null>(null);
  const [severity, setSeverity] = useState<Severity | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);

  const unread = notifications.filter((notification) => !notification.read).length;
  const results = notifications.filter(
    (notification) =>
      (!status || (status === 'Unread') === !notification.read) &&
      (!severity || notification.severity === severity) &&
      (!topic || notification.topic === topic),
  );

  return (
    <Screen>
      <Card>
        <FilterGroup label="Status" options={statuses} value={status} onChange={setStatus} />
        <FilterGroup label="Severity" options={severities} value={severity} onChange={setSeverity} />
        <FilterGroup label="Topic" options={topics} value={topic} onChange={setTopic} />
      </Card>

      <Card
        title={`${results.length} ${results.length === 1 ? 'notification' : 'notifications'}`}
        subtitle={`${unread} unread in total · tap one to toggle read`}
        action={unread > 0 ? <Button label="Mark all read" variant="secondary" onPress={markAllRead} /> : undefined}>
        {results.length === 0 ? (
          <EmptyState icon="notifications" title="Nothing here" text="No notification matches these filters." />
        ) : (
          <View>
            {results.map((notification, index) => (
              <Pressable
                key={notification.id}
                onPress={() => toggleRead(notification.id)}
                accessibilityRole="button"
                accessibilityLabel={`${notification.title}, ${notification.read ? 'read' : 'unread'}`}
                style={({ pressed }) => [
                  styles.row,
                  index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
                  pressed && styles.pressed,
                ]}>
                <Icon
                  name={severityIcon[notification.severity]}
                  color={StatusColors[severityTone[notification.severity]]}
                />
                <View style={styles.text}>
                  <View style={styles.titleRow}>
                    {!notification.read && <View style={[styles.unreadDot, { backgroundColor: theme.accent }]} />}
                    <ThemedText type={notification.read ? 'small' : 'smallBold'} style={styles.title}>
                      {notification.title}
                    </ThemedText>
                  </View>
                  <ThemedText type="small" themeColor="textSecondary">
                    {notification.body}
                  </ThemedText>
                  <View style={styles.meta}>
                    <StatusBadge label={notification.severity} tone={severityTone[notification.severity]} />
                    <ThemedText type="small" themeColor="textSecondary">
                      {notification.topic} · {notification.time}
                    </ThemedText>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  text: {
    flex: 1,
    gap: Spacing.one,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  title: {
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  pressed: {
    opacity: 0.6,
  },
});
