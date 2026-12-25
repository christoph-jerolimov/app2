import { useSyncExternalStore } from 'react';

import type { StatusTone } from '@/constants/theme';

export const severities = ['Info', 'Success', 'Warning', 'Critical'] as const;
export type Severity = (typeof severities)[number];

export const topics = ['Deployments', 'Incidents', 'Access', 'Catalog', 'Billing'] as const;
export type Topic = (typeof topics)[number];

export const severityTone: Record<Severity, StatusTone> = {
  Info: 'neutral',
  Success: 'good',
  Warning: 'warning',
  Critical: 'critical',
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  severity: Severity;
  topic: Topic;
  read: boolean;
};

const initial: Notification[] = [
  { id: 'n1', title: 'Checkout API latency is elevated', body: 'p95 latency above 800 ms for 10 minutes in eu-west-1.', time: '4 min ago', severity: 'Critical', topic: 'Incidents', read: false },
  { id: 'n2', title: 'payments-service deployed to production', body: 'Version 2.14.0 rolled out by Nora Feld.', time: '22 min ago', severity: 'Success', topic: 'Deployments', read: false },
  { id: 'n3', title: 'Access request needs your approval', body: 'Kofi Mensah requests the Maintainer role on orders-db.', time: '1 h ago', severity: 'Info', topic: 'Access', read: false },
  { id: 'n4', title: 'Build failed: storefront-web #1842', body: 'Unit tests failed on branch feature/cart-redesign.', time: '2 h ago', severity: 'Warning', topic: 'Deployments', read: false },
  { id: 'n5', title: 'New component registered', body: 'recommendation-engine was added to the catalog by team Growth.', time: '5 h ago', severity: 'Info', topic: 'Catalog', read: true },
  { id: 'n6', title: 'Incident resolved: search outage', body: 'search-indexer recovered after 18 minutes.', time: 'Yesterday', severity: 'Success', topic: 'Incidents', read: true },
  { id: 'n7', title: 'Cloud spend is 12% over forecast', body: 'Compute costs for system Storefront grew this month.', time: 'Yesterday', severity: 'Warning', topic: 'Billing', read: false },
  { id: 'n8', title: 'legacy-billing is marked deprecated', body: 'Owners should migrate consumers by the end of Q1.', time: '2 days ago', severity: 'Warning', topic: 'Catalog', read: true },
  { id: 'n9', title: 'Your access to audit-logs expires soon', body: 'The Viewer role ends in 3 days. Request an extension if needed.', time: '2 days ago', severity: 'Info', topic: 'Access', read: true },
  { id: 'n10', title: 'November invoice is available', body: 'Total: $18,420.33. Download it from Billing.', time: '3 days ago', severity: 'Info', topic: 'Billing', read: true },
  { id: 'n11', title: 'orders-service rolled back', body: 'Version 5.2.1 was rolled back after failed health checks.', time: '4 days ago', severity: 'Critical', topic: 'Deployments', read: true },
];

/** Tiny in-memory store so the header badge and the list stay in sync. Resets on reload. */
let state = initial;
const listeners = new Set<() => void>();

function setState(next: Notification[]) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => state;

export function useNotifications() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useUnreadCount() {
  return useNotifications().filter((notification) => !notification.read).length;
}

export function toggleRead(id: string) {
  setState(state.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
}

export function markAllRead() {
  setState(state.map((n) => (n.read ? n : { ...n, read: true })));
}
