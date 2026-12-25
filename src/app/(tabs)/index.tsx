import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BarChart } from '@/components/dashboard/bar-chart';
import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { activity, currentUser, kpis, orders, orderStatusTone, weeklyRevenue } from '@/data/demo';

const formatCurrency = (value: number) => `$${value.toLocaleString('en-US')}`;

export default function DashboardScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="subtitle">Hello, {currentUser.name.split(' ')[0]}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Here is how your store did this week.
        </ThemedText>
      </View>

      <View style={styles.kpis}>
        {kpis.map((kpi) => (
          <StatCard key={kpi.id} kpi={kpi} />
        ))}
      </View>

      <Card title="Revenue" subtitle="Last 7 days, per day">
        <BarChart data={weeklyRevenue} formatValue={formatCurrency} />
      </Card>

      <Card
        title="Recent orders"
        action={
          <Link href="/orders">
            <ThemedText type="linkPrimary">View all</ThemedText>
          </Link>
        }>
        <View>
          {orders.slice(0, 4).map((order, index) => (
            <ListRow
              key={order.id}
              first={index === 0}
              title={order.customer}
              subtitle={`${order.id} · ${order.date}`}
              trailing={
                <>
                  <ThemedText type="smallBold">{order.total}</ThemedText>
                  <StatusBadge label={order.status} tone={orderStatusTone[order.status]} />
                </>
              }
            />
          ))}
        </View>
      </Card>

      <Card title="Activity">
        <View>
          {activity.map((entry, index) => (
            <ListRow key={entry.id} first={index === 0} title={entry.text} subtitle={entry.time} />
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kpis: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
});
