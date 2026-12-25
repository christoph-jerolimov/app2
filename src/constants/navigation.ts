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
