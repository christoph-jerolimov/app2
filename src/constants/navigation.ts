import type { Href } from 'expo-router';

import type { IconName } from '@/components/icon';

export type NavItem = {
  /** Route file name, relative to its layout. */
  name: string;
  title: string;
  href: Href;
  icon: IconName;
};

/** Primary destinations, shown in the bottom navigation. */
export const primaryNav: NavItem[] = [
  { name: 'index', title: 'Dashboard', href: '/', icon: 'dashboard' },
  { name: 'orders', title: 'Orders', href: '/orders', icon: 'orders' },
  { name: 'customers', title: 'Customers', href: '/customers', icon: 'customers' },
  { name: 'analytics', title: 'Analytics', href: '/analytics', icon: 'analytics' },
];

/** Secondary destinations, reachable only from the drawer menu. */
export const secondaryNav: NavItem[] = [
  { name: 'products', title: 'Products', href: '/products', icon: 'products' },
  { name: 'reports', title: 'Reports', href: '/reports', icon: 'reports' },
  { name: 'team', title: 'Team', href: '/team', icon: 'team' },
  { name: 'settings', title: 'Settings', href: '/settings', icon: 'settings' },
  { name: 'help', title: 'Help & support', href: '/help', icon: 'help' },
];

/** Developer portal demos, also drawer-only. */
export const portalNav: NavItem[] = [
  { name: 'search', title: 'Search', href: '/search', icon: 'search' },
  { name: 'catalog', title: 'Software catalog', href: '/catalog', icon: 'catalog' },
  { name: 'self-service', title: 'Self-service', href: '/self-service', icon: 'selfService' },
  { name: 'notifications', title: 'Notifications', href: '/notifications', icon: 'notifications' },
  { name: 'chat', title: 'Chat', href: '/chat', icon: 'chat' },
  { name: 'api-docs', title: 'API docs', href: '/api-docs', icon: 'api' },
  { name: 'docs', title: 'Tech docs', href: '/docs', icon: 'docs' },
];

/** Drawer screens that bring their own stack header (list and detail pages). */
export const stackRoutes = ['catalog', 'self-service', 'docs'];
