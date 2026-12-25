import { View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { Avatar, ListRow } from '@/components/dashboard/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { customers } from '@/data/demo';

export default function CustomersScreen() {
  return (
    <Screen>
      <Card title="Customers" subtitle="Sorted by lifetime spend">
        <View>
          {customers.map((customer, index) => (
            <ListRow
              key={customer.id}
              first={index === 0}
              leading={<Avatar name={customer.name} />}
              title={customer.name}
              subtitle={`${customer.segment} · ${customer.orders} ${customer.orders === 1 ? 'order' : 'orders'}`}
              trailing={<ThemedText type="smallBold">{customer.spent}</ThemedText>}
            />
          ))}
        </View>
      </Card>
    </Screen>
  );
}
