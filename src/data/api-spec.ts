/** A small OpenAPI-style description of the demo "Orders API". */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export type ApiParameter = {
  name: string;
  in: 'path' | 'query' | 'header';
  type: string;
  required: boolean;
  description: string;
};

export type ApiResponse = {
  status: number;
  description: string;
  example?: unknown;
};

export type ApiOperation = {
  id: string;
  method: HttpMethod;
  path: string;
  tag: string;
  summary: string;
  description: string;
  parameters: ApiParameter[];
  requestExample?: unknown;
  responses: ApiResponse[];
};

const order = {
  id: 'ord_10482',
  customerId: 'cus_381',
  status: 'paid',
  total: { amount: 24800, currency: 'USD' },
  items: [{ sku: 'HDP-100', quantity: 1 }, { sku: 'KBD-220', quantity: 2 }],
  createdAt: '2026-12-24T09:12:44Z',
};

const notFound = { status: 404, description: 'Order not found', example: { error: 'not_found', message: 'No order with this id.' } };

export const apiSpec = {
  title: 'Orders API',
  version: '1.4.0',
  description: 'Create, query and manage customer orders. All requests need a bearer token.',
  servers: [
    { url: 'https://api.example.com/v1', description: 'Production' },
    { url: 'https://api.staging.example.com/v1', description: 'Staging' },
  ],
  tags: ['Orders', 'Refunds', 'Webhooks'],
  operations: [
    {
      id: 'listOrders', method: 'GET', path: '/orders', tag: 'Orders',
      summary: 'List orders',
      description: 'Returns orders, newest first. Results are paginated with a cursor.',
      parameters: [
        { name: 'status', in: 'query', type: 'string', required: false, description: 'Filter by status: pending, paid, shipped, refunded.' },
        { name: 'limit', in: 'query', type: 'integer', required: false, description: 'Page size, 1 to 100. Default 20.' },
        { name: 'cursor', in: 'query', type: 'string', required: false, description: 'Cursor from the previous page.' },
      ],
      responses: [
        { status: 200, description: 'A page of orders', example: { data: [order], nextCursor: 'b3JkXzEwNDgx' } },
        { status: 401, description: 'Missing or invalid token' },
      ],
    },
    {
      id: 'createOrder', method: 'POST', path: '/orders', tag: 'Orders',
      summary: 'Create an order',
      description: 'Creates an order in status pending and reserves stock for its items.',
      parameters: [
        { name: 'Idempotency-Key', in: 'header', type: 'string', required: true, description: 'Unique key to make retries safe.' },
      ],
      requestExample: { customerId: 'cus_381', items: [{ sku: 'HDP-100', quantity: 1 }] },
      responses: [
        { status: 201, description: 'Order created', example: { ...order, status: 'pending' } },
        { status: 422, description: 'Validation failed', example: { error: 'out_of_stock', sku: 'HDP-100' } },
      ],
    },
    {
      id: 'getOrder', method: 'GET', path: '/orders/{orderId}', tag: 'Orders',
      summary: 'Get an order',
      description: 'Returns a single order with its items.',
      parameters: [{ name: 'orderId', in: 'path', type: 'string', required: true, description: 'Order id, for example ord_10482.' }],
      responses: [{ status: 200, description: 'The order', example: order }, notFound],
    },
    {
      id: 'updateOrder', method: 'PUT', path: '/orders/{orderId}', tag: 'Orders',
      summary: 'Update an order',
      description: 'Replaces the items of a pending order. Paid orders cannot be changed.',
      parameters: [{ name: 'orderId', in: 'path', type: 'string', required: true, description: 'Order id.' }],
      requestExample: { items: [{ sku: 'HDP-100', quantity: 2 }] },
      responses: [{ status: 200, description: 'Updated order', example: order }, notFound, { status: 409, description: 'Order is not pending' }],
    },
    {
      id: 'cancelOrder', method: 'DELETE', path: '/orders/{orderId}', tag: 'Orders',
      summary: 'Cancel an order',
      description: 'Cancels a pending order and releases reserved stock.',
      parameters: [{ name: 'orderId', in: 'path', type: 'string', required: true, description: 'Order id.' }],
      responses: [{ status: 204, description: 'Order cancelled' }, notFound],
    },
    {
      id: 'createRefund', method: 'POST', path: '/orders/{orderId}/refunds', tag: 'Refunds',
      summary: 'Refund an order',
      description: 'Refunds a paid order fully or partially.',
      parameters: [{ name: 'orderId', in: 'path', type: 'string', required: true, description: 'Order id.' }],
      requestExample: { amount: 5420, reason: 'damaged_item' },
      responses: [
        { status: 201, description: 'Refund created', example: { id: 'ref_771', orderId: 'ord_10482', amount: 5420, status: 'processing' } },
        notFound,
      ],
    },
    {
      id: 'listRefunds', method: 'GET', path: '/orders/{orderId}/refunds', tag: 'Refunds',
      summary: 'List refunds of an order',
      description: 'Returns all refunds that were created for the order.',
      parameters: [{ name: 'orderId', in: 'path', type: 'string', required: true, description: 'Order id.' }],
      responses: [{ status: 200, description: 'Refunds', example: { data: [{ id: 'ref_771', amount: 5420, status: 'processing' }] } }],
    },
    {
      id: 'createWebhook', method: 'POST', path: '/webhooks', tag: 'Webhooks',
      summary: 'Register a webhook',
      description: 'Sends order events to your endpoint. Deliveries are signed with HMAC-SHA256.',
      parameters: [],
      requestExample: { url: 'https://example.com/hooks/orders', events: ['order.paid', 'order.refunded'] },
      responses: [{ status: 201, description: 'Webhook registered', example: { id: 'wh_52', secret: 'whsec_demo' } }],
    },
    {
      id: 'deleteWebhook', method: 'DELETE', path: '/webhooks/{webhookId}', tag: 'Webhooks',
      summary: 'Delete a webhook',
      description: 'Stops deliveries to the endpoint.',
      parameters: [{ name: 'webhookId', in: 'path', type: 'string', required: true, description: 'Webhook id.' }],
      responses: [{ status: 204, description: 'Webhook deleted' }],
    },
  ] satisfies ApiOperation[] as ApiOperation[],
};
