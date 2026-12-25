export type ChatMessage = {
  id: string;
  from: 'me' | 'bot';
  text: string;
  time: string;
};

export const botName = 'Platform Bot';

export const initialMessages: ChatMessage[] = [
  { id: 'm1', from: 'bot', text: 'Hi Alex! I am a scripted demo bot. Ask me about deployments, incidents or access requests.', time: '09:02' },
  { id: 'm2', from: 'me', text: 'What was deployed today?', time: '09:03' },
  { id: 'm3', from: 'bot', text: 'payments-service 2.14.0 went to production 22 minutes ago. storefront-web #1842 failed its unit tests and was not deployed.', time: '09:03' },
];

export const suggestions = ['Any open incidents?', 'How do I request access?', 'Show deployment status', 'Who owns orders-service?'];

const replies: { keywords: string[]; text: string }[] = [
  { keywords: ['incident', 'outage', 'down'], text: 'There is 1 open incident: "Checkout API latency is elevated" (critical, 4 min old). The search outage from yesterday is resolved.' },
  { keywords: ['access', 'permission', 'role'], text: 'Open Self-service and pick "Request access". Requests are approved by the owning team, usually within a day.' },
  { keywords: ['deploy', 'release', 'status'], text: 'Today: payments-service 2.14.0 is live. storefront-web #1842 failed. orders-service is unchanged since the rollback to 5.2.0.' },
  { keywords: ['own', 'team', 'who'], text: 'orders-service is owned by team-orders. You can find every owner in the Software catalog.' },
  { keywords: ['doc', 'guide', 'how'], text: 'Have a look at Tech docs. "Getting started" and the "Deployment guide" are good first reads.' },
  { keywords: ['hello', 'hi', 'hey', 'thanks', 'thank'], text: 'Happy to help! Anything else?' },
];

/** Picks a canned answer by keyword. There is no real model or backend behind this chat. */
export function getReply(message: string) {
  const text = message.toLowerCase();
  const match = replies.find((reply) => reply.keywords.some((keyword) => text.includes(keyword)));
  return match?.text ?? 'I am only a demo and know a few topics: deployments, incidents, access, owners and docs.';
}
