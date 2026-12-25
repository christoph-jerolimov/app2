import { View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import type { StatusTone } from '@/constants/theme';
import { products } from '@/data/demo';

function stockStatus(stock: number): { label: string; tone: StatusTone } {
  if (stock === 0) return { label: 'Out of stock', tone: 'critical' };
  if (stock < 15) return { label: `Low · ${stock} left`, tone: 'warning' };
  return { label: `${stock} in stock`, tone: 'good' };
}

export default function ProductsScreen() {
  return (
    <Screen>
      <Card title="Products" subtitle="Sorted by units sold">
        <View>
          {products.map((product, index) => (
            <ListRow
              key={product.id}
              first={index === 0}
              title={product.name}
              subtitle={`${product.category} · ${product.sold} sold`}
              trailing={
                <>
                  <ThemedText type="smallBold">{product.price}</ThemedText>
                  <StatusBadge {...stockStatus(product.stock)} />
                </>
              }
            />
          ))}
        </View>
      </Card>
    </Screen>
  );
}
