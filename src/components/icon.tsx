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
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  notifications: { ios: 'bell', android: 'notifications', web: 'notifications' },
  catalog: { ios: 'square.grid.3x3', android: 'category', web: 'category' },
  selfService: { ios: 'plus.circle', android: 'add_circle', web: 'add_circle' },
  chat: { ios: 'bubble.left.and.bubble.right', android: 'chat', web: 'chat' },
  api: { ios: 'curlybraces', android: 'api', web: 'api' },
  docs: { ios: 'book', android: 'menu_book', web: 'menu_book' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  send: { ios: 'paperplane.fill', android: 'send', web: 'send' },
  filter: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  component: { ios: 'puzzlepiece.extension', android: 'extension', web: 'extension' },
  resource: { ios: 'cylinder', android: 'storage', web: 'storage' },
  system: { ios: 'square.stack.3d.up', android: 'hub', web: 'hub' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  success: { ios: 'checkmark.circle', android: 'check_circle', web: 'check_circle' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  critical: { ios: 'xmark.octagon', android: 'error', web: 'error' },
  expand: { ios: 'chevron.down', android: 'expand_more', web: 'expand_more' },
  collapse: { ios: 'chevron.up', android: 'expand_less', web: 'expand_less' },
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
