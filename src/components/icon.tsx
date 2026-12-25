import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

type SymbolName = Exclude<SymbolViewProps['name'], string>;

/** App icons: SF Symbols on iOS, Material Symbols on Android and web. */
const icons = {
  dashboard: { ios: 'square.grid.2x2', android: 'dashboard', web: 'dashboard' },
  orders: { ios: 'cart', android: 'shopping_cart', web: 'shopping_cart' },
  customers: { ios: 'person.2', android: 'group', web: 'group' },
  analytics: { ios: 'chart.bar', android: 'bar_chart', web: 'bar_chart' },
  more: { ios: 'line.3.horizontal', android: 'menu', web: 'menu' },
  products: { ios: 'shippingbox', android: 'inventory_2', web: 'inventory_2' },
  reports: { ios: 'doc.text', android: 'description', web: 'description' },
  team: { ios: 'person.3', android: 'groups', web: 'groups' },
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  help: { ios: 'questionmark.circle', android: 'help', web: 'help' },
  up: { ios: 'arrow.up.right', android: 'trending_up', web: 'trending_up' },
  down: { ios: 'arrow.down.right', android: 'trending_down', web: 'trending_down' },
  chevron: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  download: { ios: 'arrow.down.circle', android: 'download', web: 'download' },
} satisfies Record<string, SymbolName>;

export type IconName = keyof typeof icons;

type Props = {
  name: IconName;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export function Icon({ name, size = 22, color, style }: Props) {
  return <SymbolView name={icons[name]} size={size} tintColor={color} style={style} />;
}
