import type { StatusTone } from '@/constants/theme';

/** Static demo data for the admin dashboard. Replace with real API calls. */

export type Kpi = {
  id: string;
  label: string;
  value: string;
  /** Change versus the previous period, in percent. */
  change: number;
};

export const kpis: Kpi[] = [
  { id: 'revenue', label: 'Revenue', value: '$48,290', change: 12.4 },
  { id: 'orders', label: 'Orders', value: '1,284', change: 8.1 },
  { id: 'customers', label: 'New customers', value: '312', change: -2.3 },
  { id: 'conversion', label: 'Conversion', value: '3.6%', change: 0.4 },
];

export type ChartPoint = { label: string; value: number };

export const weeklyRevenue: ChartPoint[] = [
  { label: 'Mon', value: 5200 },
  { label: 'Tue', value: 6100 },
  { label: 'Wed', value: 5800 },
  { label: 'Thu', value: 7400 },
  { label: 'Fri', value: 8900 },
  { label: 'Sat', value: 8250 },
  { label: 'Sun', value: 6640 },
];

export const monthlyVisitors: ChartPoint[] = [
  { label: 'Jul', value: 18200 },
  { label: 'Aug', value: 19400 },
  { label: 'Sep', value: 21100 },
  { label: 'Oct', value: 20300 },
  { label: 'Nov', value: 24800 },
  { label: 'Dec', value: 27600 },
];

export const trafficSources: ChartPoint[] = [
  { label: 'Organic search', value: 42 },
  { label: 'Direct', value: 24 },
  { label: 'Social', value: 17 },
  { label: 'Email', value: 11 },
  { label: 'Referral', value: 6 },
];

export type OrderStatus = 'Paid' | 'Pending' | 'Shipped' | 'Refunded';

export const orderStatusTone: Record<OrderStatus, StatusTone> = {
  Paid: 'good',
  Pending: 'warning',
  Shipped: 'neutral',
  Refunded: 'critical',
};

export type Order = {
  id: string;
  customer: string;
  date: string;
  total: string;
  items: number;
  status: OrderStatus;
};

export const orders: Order[] = [
  { id: '#10482', customer: 'Amelia Brandt', date: 'Dec 24', total: '$248.00', items: 3, status: 'Paid' },
  { id: '#10481', customer: 'Jonas Keller', date: 'Dec 24', total: '$89.90', items: 1, status: 'Pending' },
  { id: '#10480', customer: 'Priya Natarajan', date: 'Dec 23', total: '$1,120.50', items: 7, status: 'Shipped' },
  { id: '#10479', customer: 'Lucas Moreau', date: 'Dec 23', total: '$54.20', items: 2, status: 'Paid' },
  { id: '#10478', customer: 'Sofia Lindqvist', date: 'Dec 22', total: '$312.75', items: 4, status: 'Refunded' },
  { id: '#10477', customer: 'Daniel Okafor', date: 'Dec 22', total: '$76.00', items: 1, status: 'Shipped' },
  { id: '#10476', customer: 'Mei Tanaka', date: 'Dec 21', total: '$432.10', items: 5, status: 'Paid' },
  { id: '#10475', customer: 'Henrik Olsen', date: 'Dec 21', total: '$18.99', items: 1, status: 'Pending' },
  { id: '#10474', customer: 'Clara Weiss', date: 'Dec 20', total: '$640.00', items: 6, status: 'Paid' },
  { id: '#10473', customer: 'Tomás Rivera', date: 'Dec 20', total: '$129.40', items: 2, status: 'Shipped' },
];

export type Customer = {
  id: string;
  name: string;
  email: string;
  orders: number;
  spent: string;
  segment: 'VIP' | 'Returning' | 'New';
};

export const customers: Customer[] = [
  { id: 'c1', name: 'Priya Natarajan', email: 'priya@example.com', orders: 42, spent: '$8,412', segment: 'VIP' },
  { id: 'c2', name: 'Clara Weiss', email: 'clara@example.com', orders: 31, spent: '$6,280', segment: 'VIP' },
  { id: 'c3', name: 'Amelia Brandt', email: 'amelia@example.com', orders: 18, spent: '$3,104', segment: 'Returning' },
  { id: 'c4', name: 'Mei Tanaka', email: 'mei@example.com', orders: 12, spent: '$2,650', segment: 'Returning' },
  { id: 'c5', name: 'Daniel Okafor', email: 'daniel@example.com', orders: 9, spent: '$1,190', segment: 'Returning' },
  { id: 'c6', name: 'Lucas Moreau', email: 'lucas@example.com', orders: 4, spent: '$388', segment: 'Returning' },
  { id: 'c7', name: 'Jonas Keller', email: 'jonas@example.com', orders: 1, spent: '$90', segment: 'New' },
  { id: 'c8', name: 'Henrik Olsen', email: 'henrik@example.com', orders: 1, spent: '$19', segment: 'New' },
];

export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  sold: number;
};

export const products: Product[] = [
  { id: 'p1', name: 'Wireless Headphones', category: 'Audio', price: '$129.00', stock: 84, sold: 412 },
  { id: 'p2', name: 'Mechanical Keyboard', category: 'Accessories', price: '$89.90', stock: 12, sold: 356 },
  { id: 'p3', name: 'USB-C Dock', category: 'Accessories', price: '$149.00', stock: 0, sold: 298 },
  { id: 'p4', name: '4K Monitor 27"', category: 'Displays', price: '$399.00', stock: 23, sold: 187 },
  { id: 'p5', name: 'Laptop Stand', category: 'Accessories', price: '$39.00', stock: 140, sold: 164 },
  { id: 'p6', name: 'Webcam Pro', category: 'Video', price: '$79.00', stock: 7, sold: 121 },
];

export type Report = { id: string; title: string; period: string; size: string };

export const reports: Report[] = [
  { id: 'r1', title: 'Monthly sales summary', period: 'November 2026', size: 'PDF · 1.2 MB' },
  { id: 'r2', title: 'Customer retention', period: 'Q3 2026', size: 'PDF · 840 KB' },
  { id: 'r3', title: 'Inventory valuation', period: 'November 2026', size: 'CSV · 96 KB' },
  { id: 'r4', title: 'Refunds and chargebacks', period: 'Q3 2026', size: 'CSV · 31 KB' },
  { id: 'r5', title: 'Marketing attribution', period: 'October 2026', size: 'PDF · 2.4 MB' },
];

export type TeamMember = { id: string; name: string; role: string; online: boolean };

export const team: TeamMember[] = [
  { id: 't1', name: 'Alex Morgan', role: 'Owner', online: true },
  { id: 't2', name: 'Nora Feld', role: 'Operations lead', online: true },
  { id: 't3', name: 'Samir Haddad', role: 'Support', online: false },
  { id: 't4', name: 'Ingrid Sol', role: 'Marketing', online: true },
  { id: 't5', name: 'Kofi Mensah', role: 'Developer', online: false },
];

export const currentUser = { name: 'Alex Morgan', email: 'alex@example.com' };

export type Activity = { id: string; text: string; time: string };

export const activity: Activity[] = [
  { id: 'a1', text: 'Order #10482 was paid', time: '5 min ago' },
  { id: 'a2', text: 'USB-C Dock is out of stock', time: '1 h ago' },
  { id: 'a3', text: 'Nora Feld exported "Monthly sales summary"', time: '3 h ago' },
  { id: 'a4', text: 'Refund issued for order #10478', time: 'Yesterday' },
];
