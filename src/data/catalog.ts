import type { IconName } from '@/components/icon';
import type { StatusTone } from '@/constants/theme';

import type { ChartPoint } from './demo';

/** Demo software catalog, modeled after the entity kinds of a developer portal. */

export const kinds = ['Component', 'API', 'Resource', 'System'] as const;
export type Kind = (typeof kinds)[number];

export const kindIcon: Record<Kind, IconName> = {
  Component: 'component',
  API: 'api',
  Resource: 'resource',
  System: 'system',
};

export const lifecycles = ['production', 'experimental', 'deprecated'] as const;
export type Lifecycle = (typeof lifecycles)[number];

export const lifecycleTone: Record<Lifecycle, StatusTone> = {
  production: 'good',
  experimental: 'warning',
  deprecated: 'critical',
};

export type Entity = {
  name: string;
  title: string;
  kind: Kind;
  type: string;
  owner: string;
  lifecycle: Lifecycle;
  system: string;
  description: string;
  tags: string[];
  dependsOn: string[];
  providesApis: string[];
  consumesApis: string[];
  /** Slug of a page in the tech docs, if the entity has one. */
  docs?: string;
};

export const entities: Entity[] = [
  { name: 'storefront-web', title: 'Storefront Web', kind: 'Component', type: 'website', owner: 'team-storefront', lifecycle: 'production', system: 'storefront', description: 'Customer-facing web shop, server-rendered with React.', tags: ['typescript', 'react', 'web'], dependsOn: ['orders-service', 'catalog-service'], providesApis: [], consumesApis: ['orders-api', 'catalog-api'], docs: 'getting-started' },
  { name: 'orders-service', title: 'Orders Service', kind: 'Component', type: 'service', owner: 'team-orders', lifecycle: 'production', system: 'storefront', description: 'Creates, updates and tracks customer orders.', tags: ['go', 'grpc', 'backend'], dependsOn: ['orders-db', 'payments-service', 'events-bus'], providesApis: ['orders-api'], consumesApis: ['payments-api'], docs: 'architecture' },
  { name: 'payments-service', title: 'Payments Service', kind: 'Component', type: 'service', owner: 'team-payments', lifecycle: 'production', system: 'payments', description: 'Authorizes and captures payments with external providers.', tags: ['java', 'pci', 'backend'], dependsOn: ['payments-db', 'events-bus'], providesApis: ['payments-api'], consumesApis: [], docs: 'incident-runbook' },
  { name: 'catalog-service', title: 'Catalog Service', kind: 'Component', type: 'service', owner: 'team-storefront', lifecycle: 'production', system: 'storefront', description: 'Product data, prices and stock levels.', tags: ['typescript', 'node', 'backend'], dependsOn: ['catalog-db', 'media-bucket'], providesApis: ['catalog-api'], consumesApis: [] },
  { name: 'recommendation-engine', title: 'Recommendation Engine', kind: 'Component', type: 'service', owner: 'team-growth', lifecycle: 'experimental', system: 'growth', description: 'Suggests products based on browsing and order history.', tags: ['python', 'ml'], dependsOn: ['events-bus'], providesApis: [], consumesApis: ['catalog-api', 'orders-api'] },
  { name: 'design-system', title: 'Design System', kind: 'Component', type: 'library', owner: 'team-storefront', lifecycle: 'production', system: 'storefront', description: 'Shared React components and design tokens.', tags: ['typescript', 'react', 'library'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'legacy-billing', title: 'Legacy Billing', kind: 'Component', type: 'service', owner: 'team-payments', lifecycle: 'deprecated', system: 'payments', description: 'Old invoicing monolith, being replaced by payments-service.', tags: ['java', 'backend'], dependsOn: ['payments-db'], providesApis: [], consumesApis: [] },
  { name: 'orders-api', title: 'Orders API', kind: 'API', type: 'openapi', owner: 'team-orders', lifecycle: 'production', system: 'storefront', description: 'REST API to create and query orders.', tags: ['rest', 'public'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'payments-api', title: 'Payments API', kind: 'API', type: 'grpc', owner: 'team-payments', lifecycle: 'production', system: 'payments', description: 'Internal gRPC API for payment authorization.', tags: ['grpc', 'internal'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'catalog-api', title: 'Catalog API', kind: 'API', type: 'openapi', owner: 'team-storefront', lifecycle: 'experimental', system: 'storefront', description: 'REST API for products, prices and stock.', tags: ['rest', 'public'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'orders-db', title: 'Orders DB', kind: 'Resource', type: 'database', owner: 'team-orders', lifecycle: 'production', system: 'storefront', description: 'PostgreSQL cluster for order data.', tags: ['postgres'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'payments-db', title: 'Payments DB', kind: 'Resource', type: 'database', owner: 'team-payments', lifecycle: 'production', system: 'payments', description: 'Encrypted PostgreSQL cluster for payment records.', tags: ['postgres', 'pci'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'catalog-db', title: 'Catalog DB', kind: 'Resource', type: 'database', owner: 'team-storefront', lifecycle: 'production', system: 'storefront', description: 'Document store for product data.', tags: ['mongodb'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'media-bucket', title: 'Media Bucket', kind: 'Resource', type: 'bucket', owner: 'team-storefront', lifecycle: 'production', system: 'storefront', description: 'Object storage for product images.', tags: ['s3'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'events-bus', title: 'Events Bus', kind: 'Resource', type: 'queue', owner: 'team-platform', lifecycle: 'production', system: 'platform', description: 'Kafka cluster for domain events.', tags: ['kafka'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'storefront', title: 'Storefront', kind: 'System', type: 'system', owner: 'team-storefront', lifecycle: 'production', system: 'storefront', description: 'Everything customers use to browse and buy.', tags: ['customer-facing'], dependsOn: [], providesApis: [], consumesApis: [] },
  { name: 'payments', title: 'Payments', kind: 'System', type: 'system', owner: 'team-payments', lifecycle: 'production', system: 'payments', description: 'Payment processing and invoicing.', tags: ['pci'], dependsOn: [], providesApis: [], consumesApis: [] },
];

export const owners = [...new Set(entities.map((entity) => entity.owner))].sort();
export const types = [...new Set(entities.map((entity) => entity.type))].sort();
export const allTags = [...new Set(entities.flatMap((entity) => entity.tags))].sort();

export function getEntity(name: string) {
  return entities.find((entity) => entity.name === name);
}

/** Entities that list `name` as a dependency. */
export function getDependents(name: string) {
  return entities.filter((entity) => entity.dependsOn.includes(name));
}

/** Components that provide the API `name`. */
export function getProviders(name: string) {
  return entities.filter((entity) => entity.providesApis.includes(name));
}

/** Components that consume the API `name`. */
export function getConsumers(name: string) {
  return entities.filter((entity) => entity.consumesApis.includes(name));
}

/** Entities that belong to the system `name`. */
export function getSystemMembers(name: string) {
  return entities.filter((entity) => entity.system === name && entity.kind !== 'System');
}

// --- Generated demo metrics -------------------------------------------------
// Numbers are derived from the entity name, so they are stable but not real.

function seed(name: string) {
  let hash = 7;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  return hash;
}

function series(name: string, labels: string[], min: number, max: number): ChartPoint[] {
  const base = seed(name);
  return labels.map((label, index) => ({
    label,
    value: min + ((base * (index + 3) * 17) % (max - min + 1)),
  }));
}

const weeks = ['W46', 'W47', 'W48', 'W49', 'W50', 'W51'];

export type BuildStatus = 'Passed' | 'Failed' | 'Running';

export const buildStatusTone: Record<BuildStatus, StatusTone> = {
  Passed: 'good',
  Failed: 'critical',
  Running: 'neutral',
};

export type Build = {
  id: string;
  branch: string;
  commit: string;
  status: BuildStatus;
  duration: string;
  when: string;
};

const languagesByTag: Record<string, ChartPoint[]> = {
  typescript: [{ label: 'TypeScript', value: 82 }, { label: 'CSS', value: 11 }, { label: 'Shell', value: 7 }],
  go: [{ label: 'Go', value: 91 }, { label: 'Makefile', value: 5 }, { label: 'Dockerfile', value: 4 }],
  java: [{ label: 'Java', value: 88 }, { label: 'Kotlin', value: 8 }, { label: 'Shell', value: 4 }],
  python: [{ label: 'Python', value: 76 }, { label: 'Jupyter', value: 19 }, { label: 'Shell', value: 5 }],
};

export function getMetrics(entity: Entity) {
  const base = seed(entity.name);
  const branches = ['main', 'main', 'feature/cart-redesign', 'main', 'fix/timeout', 'main'];
  const whens = ['12 min ago', '2 h ago', '5 h ago', 'Yesterday', 'Yesterday', '2 days ago'];
  const builds: Build[] = branches.map((branch, index) => {
    const roll = (base + index * 37) % 10;
    return {
      id: `#${1800 + (base % 90) - index}`,
      branch,
      commit: ((base * (index + 11) * 2654435761) >>> 0).toString(16).padStart(8, '0').slice(0, 7),
      status: index === 0 && roll > 6 ? 'Running' : roll < 2 ? 'Failed' : 'Passed',
      duration: `${3 + ((base + index) % 6)}m ${(base * (index + 1)) % 60}s`,
      when: whens[index],
    };
  });
  const languageTag = entity.tags.find((tag) => tag in languagesByTag);

  return {
    uptime: `${(99.5 + (base % 49) / 100).toFixed(2)}%`,
    coverage: `${62 + (base % 33)}%`,
    openIncidents: base % 3,
    deployments: series(entity.name, weeks, 2, 14),
    buildMinutes: series(`${entity.name}-build`, weeks, 3, 9),
    builds,
    languages: languageTag ? languagesByTag[languageTag] : [],
  };
}
