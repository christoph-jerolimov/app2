import type { JsonSchema, UISchemaElement } from '@jsonforms/core';

import type { IconName } from '@/components/icon';

/**
 * Self-service templates. Each form is described only by a JSON Schema (data and validation)
 * and a JSON Forms UI schema (layout); `components/json-forms` renders them.
 */
export type Template = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  owner: string;
  schema: JsonSchema;
  uischema: UISchemaElement;
  initialData: Record<string, unknown>;
};

const control = (property: string, options?: Record<string, unknown>) => ({
  type: 'Control',
  scope: `#/properties/${property}`,
  ...(options ? { options } : {}),
});

export const templates: Template[] = [
  {
    id: 'new-service',
    title: 'Create a service',
    description: 'Scaffold a repository with CI, a Dockerfile and a catalog entry.',
    icon: 'component',
    owner: 'team-platform',
    schema: {
      type: 'object',
      required: ['name', 'owner', 'language'],
      properties: {
        name: { type: 'string', title: 'Service name', description: 'Lowercase letters, digits and dashes.', pattern: '^[a-z][a-z0-9-]{2,30}$' },
        description: { type: 'string', title: 'Description', maxLength: 200 },
        owner: { type: 'string', title: 'Owner', enum: ['team-storefront', 'team-orders', 'team-payments', 'team-growth', 'team-platform'] },
        language: { type: 'string', title: 'Language', enum: ['TypeScript', 'Go', 'Java', 'Python'] },
        replicas: { type: 'integer', title: 'Replicas', minimum: 1, maximum: 10 },
        publicApi: { type: 'boolean', title: 'Expose a public API', description: 'Adds an ingress and an OpenAPI skeleton.' },
      },
    },
    uischema: {
      type: 'VerticalLayout',
      elements: [
        { type: 'Group', label: 'Basics', elements: [control('name'), control('description', { multi: true }), control('owner')] },
        { type: 'Group', label: 'Runtime', elements: [control('language'), control('replicas'), control('publicApi')] },
      ],
    } as UISchemaElement,
    initialData: { replicas: 2, publicApi: false },
  },
  {
    id: 'request-database',
    title: 'Request a database',
    description: 'Provision a managed database with backups and monitoring.',
    icon: 'resource',
    owner: 'team-platform',
    schema: {
      type: 'object',
      required: ['name', 'engine', 'environment', 'storageGb'],
      properties: {
        name: { type: 'string', title: 'Database name', minLength: 3 },
        engine: { type: 'string', title: 'Engine', enum: ['PostgreSQL', 'MySQL', 'MongoDB'] },
        environment: { type: 'string', title: 'Environment', enum: ['staging', 'production'] },
        storageGb: { type: 'number', title: 'Storage (GB)', minimum: 10, maximum: 500 },
        backups: { type: 'boolean', title: 'Daily backups' },
        retentionDays: { type: 'integer', title: 'Backup retention (days)', minimum: 1, maximum: 90 },
      },
    },
    uischema: {
      type: 'VerticalLayout',
      elements: [
        control('name'),
        control('engine'),
        control('environment'),
        { type: 'HorizontalLayout', elements: [control('storageGb'), control('retentionDays')] },
        control('backups'),
      ],
    } as UISchemaElement,
    initialData: { storageGb: 20, backups: true, retentionDays: 14 },
  },
  {
    id: 'request-access',
    title: 'Request access',
    description: 'Ask the owning team for a role on a system or resource.',
    icon: 'team',
    owner: 'team-security',
    schema: {
      type: 'object',
      required: ['resource', 'role', 'reason'],
      properties: {
        resource: { type: 'string', title: 'Resource', enum: ['orders-db', 'payments-db', 'audit-logs', 'events-bus'] },
        role: { type: 'string', title: 'Role', enum: ['Viewer', 'Editor', 'Maintainer'] },
        reason: { type: 'string', title: 'Reason', description: 'Why do you need this access?', minLength: 10 },
        durationDays: { type: 'integer', title: 'Duration (days)', minimum: 1, maximum: 30 },
        emergency: { type: 'boolean', title: 'Emergency access', description: 'Granted immediately and reviewed afterwards.' },
      },
    },
    uischema: {
      type: 'VerticalLayout',
      elements: [control('resource'), control('role'), control('reason', { multi: true }), control('durationDays'), control('emergency')],
    } as UISchemaElement,
    initialData: { durationDays: 7, emergency: false },
  },
  {
    id: 'report-incident',
    title: 'Report an incident',
    description: 'Open an incident and page the on-call engineer.',
    icon: 'warning',
    owner: 'team-platform',
    schema: {
      type: 'object',
      required: ['title', 'severity', 'service'],
      properties: {
        title: { type: 'string', title: 'Title', minLength: 5 },
        severity: { type: 'string', title: 'Severity', enum: ['SEV1', 'SEV2', 'SEV3'] },
        service: { type: 'string', title: 'Affected service', enum: ['storefront-web', 'orders-service', 'payments-service', 'catalog-service'] },
        details: { type: 'string', title: 'What is happening?' },
        customerImpact: { type: 'boolean', title: 'Customers are affected' },
      },
    },
    uischema: {
      type: 'VerticalLayout',
      elements: [control('title'), control('severity'), control('service'), control('details', { multi: true }), control('customerImpact')],
    } as UISchemaElement,
    initialData: { customerImpact: false },
  },
];

export function getTemplate(id: string) {
  return templates.find((template) => template.id === id);
}
