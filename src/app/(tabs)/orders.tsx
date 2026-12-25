import { View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { orders, orderStatusTone } from '@/data/demo';

export default function OrdersScreen() {
  const open = orders.filter((order) => order.status === 'Pending').length;

  return (
    <Screen>
      <Card title="All orders" subtitle={`${orders.length} orders · ${open} awaiting payment`}>
        <View>
          {orders.map((order, index) => (
            <ListRow
              key={order.id}
              first={index === 0}
              title={order.customer}
              subtitle={`${order.id} · ${order.date} · ${order.items} ${order.items === 1 ? 'item' : 'items'}`}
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
    </Screen>
  );
}
