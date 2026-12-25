/** Demo tech docs. Each page is plain Markdown, rendered by `components/markdown.tsx`. */

export type DocPage = {
  slug: string;
  title: string;
  summary: string;
  owner: string;
  updated: string;
  content: string;
};

const gettingStarted = `
# Getting started

This guide takes you from a fresh laptop to a running **storefront** in about ten minutes.

## Prerequisites

- Node.js 22 or newer
- Docker Desktop, with at least *4 GB* of memory
- Access to the \`acme\` GitHub organization

## Install

1. Clone the repository.
2. Install the dependencies.
3. Start the local stack.

\`\`\`sh
git clone https://github.com/acme/storefront.git
cd storefront
npm install
npm run dev
\`\`\`

The web shop is now available at \`http://localhost:3000\`.

> **Tip:** run \`npm run seed\` once to load demo products and orders.

## Next steps

- Read the [architecture overview](/docs/architecture).
- Learn how to ship in the [deployment guide](/docs/deployment).
- Browse the [Expo documentation](https://docs.expo.dev) for the mobile app.
`;

const architecture = `
# Architecture overview

The platform is split into small services that talk over **REST**, **gRPC** and an event bus.

## Services

| Service | Language | Owner | Data store |
| --- | --- | --- | --- |
| storefront-web | TypeScript | team-storefront | none |
| orders-service | Go | team-orders | PostgreSQL |
| payments-service | Java | team-payments | PostgreSQL |
| catalog-service | TypeScript | team-storefront | MongoDB |

## Request flow

1. The browser calls \`storefront-web\`.
2. \`storefront-web\` reads products from \`catalog-service\`.
3. Checkout creates an order in \`orders-service\`.
4. \`orders-service\` asks \`payments-service\` to authorize the payment.
5. Both services publish events to the bus.

## Events

Events are JSON documents with a stable envelope:

\`\`\`json
{
  "type": "order.paid",
  "id": "evt_91c2",
  "occurredAt": "2026-12-24T09:12:44Z",
  "data": { "orderId": "ord_10482" }
}
\`\`\`

> Consumers must be idempotent: the bus delivers *at least once*.

---

See the [incident runbook](/docs/incident-runbook) for what to do when a service is down.
`;

const deployment = `
# Deployment guide

Every merge to \`main\` is built, tested and deployed to **staging** automatically. Production needs one manual approval.

## Environments

| Environment | URL | Deploys |
| --- | --- | --- |
| Staging | staging.example.com | on every merge |
| Production | example.com | after approval |

## Release checklist

- All checks on the pull request are green
- Database migrations are backwards compatible
- Feature flags default to *off*
- The on-call engineer knows about the release

## Rolling back

Run the rollback command with the version you want to restore:

\`\`\`sh
deploy rollback orders-service --to 5.2.0
\`\`\`

A rollback takes about two minutes. It does **not** revert database migrations.

### Configuration

Runtime settings live in \`deploy/values.yaml\`:

\`\`\`yaml
replicas: 3
resources:
  cpu: 500m
  memory: 512Mi
\`\`\`
`;

const incidentRunbook = `
# Incident runbook

Use this page when a production service is degraded or down.

## Severity levels

| Level | Meaning | Response time |
| --- | --- | --- |
| SEV1 | Checkout is down | 5 minutes |
| SEV2 | A feature is degraded | 30 minutes |
| SEV3 | Minor issue, workaround exists | next business day |

## First 15 minutes

1. **Acknowledge** the page.
2. Open an incident channel and name an incident lead.
3. Check the dashboards for the affected service.
4. Decide: roll back, fail over, or keep investigating.

> When in doubt, roll back first and investigate later.

## Useful commands

\`\`\`sh
kubectl get pods -n payments
kubectl logs deploy/payments-service --since=15m
\`\`\`

## After the incident

- Write a blameless post-mortem within *five* working days.
- Create follow-up tickets and link them in the incident.
- Update this runbook if a step was missing.
`;

export const docPages: DocPage[] = [
  { slug: 'getting-started', title: 'Getting started', summary: 'Set up your machine and run the storefront locally.', owner: 'team-storefront', updated: 'Dec 18, 2026', content: gettingStarted },
  { slug: 'architecture', title: 'Architecture overview', summary: 'Services, request flow and events.', owner: 'team-platform', updated: 'Dec 10, 2026', content: architecture },
  { slug: 'deployment', title: 'Deployment guide', summary: 'Environments, release checklist and rollbacks.', owner: 'team-platform', updated: 'Nov 28, 2026', content: deployment },
  { slug: 'incident-runbook', title: 'Incident runbook', summary: 'What to do when production is degraded.', owner: 'team-payments', updated: 'Nov 12, 2026', content: incidentRunbook },
];

export function getDocPage(slug: string) {
  return docPages.find((page) => page.slug === slug);
}
