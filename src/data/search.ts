import type { Href } from 'expo-router';

import { apiSpec } from './api-spec';
import { entities } from './catalog';
import { customers, orders } from './demo';
import { docPages } from './docs';
import { templates } from './self-service';

export const resultTypes = ['Catalog', 'Docs', 'API', 'Templates', 'Orders', 'Customers'] as const;
export type ResultType = (typeof resultTypes)[number];

export type SearchResult = {
  id: string;
  type: ResultType;
  title: string;
  subtitle: string;
  /** Extra text that is searched but not shown. */
  keywords: string;
  href: Href;
};

/** One flat index over all demo data. A real app would query a search backend instead. */
const index: SearchResult[] = [
  ...entities.map((entity): SearchResult => ({
    id: `entity-${entity.name}`,
    type: 'Catalog',
    title: entity.title,
    subtitle: `${entity.kind} · ${entity.type} · ${entity.owner}`,
    keywords: [entity.name, entity.description, ...entity.tags].join(' '),
    href: { pathname: '/catalog/[name]', params: { name: entity.name } },
  })),
  ...docPages.map((page): SearchResult => ({
    id: `doc-${page.slug}`,
    type: 'Docs',
    title: page.title,
    subtitle: page.summary,
    keywords: page.content,
    href: { pathname: '/docs/[slug]', params: { slug: page.slug } },
  })),
  ...apiSpec.operations.map((operation): SearchResult => ({
    id: `api-${operation.id}`,
    type: 'API',
    title: `${operation.method} ${operation.path}`,
    subtitle: operation.summary,
    keywords: `${operation.description} ${operation.tag} ${operation.id}`,
    href: '/api-docs',
  })),
  ...templates.map((template): SearchResult => ({
    id: `template-${template.id}`,
    type: 'Templates',
    title: template.title,
    subtitle: template.description,
    keywords: template.owner,
    href: { pathname: '/self-service/[template]', params: { template: template.id } },
  })),
  ...orders.map((order): SearchResult => ({
    id: `order-${order.id}`,
    type: 'Orders',
    title: `Order ${order.id}`,
    subtitle: `${order.customer} · ${order.total} · ${order.status}`,
    keywords: order.date,
    href: '/orders',
  })),
  ...customers.map((customer): SearchResult => ({
    id: `customer-${customer.id}`,
    type: 'Customers',
    title: customer.name,
    subtitle: `${customer.email} · ${customer.segment}`,
    keywords: '',
    href: '/customers',
  })),
];

/** Matches every word of the query against title, subtitle and keywords. */
export function search(query: string): SearchResult[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return index
    .map((result) => {
      const title = result.title.toLowerCase();
      const rest = `${result.subtitle} ${result.keywords}`.toLowerCase();
      if (!words.every((word) => title.includes(word) || rest.includes(word))) return null;
      // Title matches rank above matches in the description or body.
      const score = words.filter((word) => title.includes(word)).length;
      return { result, score };
    })
    .filter((entry) => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.result);
}
