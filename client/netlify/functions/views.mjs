import { getStore } from '@netlify/blobs';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

// Read-modify-write is not atomic: two simultaneous first visits can count as one. Fine for a portfolio.
export default async (req) => {
  if (req.method !== 'GET' && req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const store = getStore({ name: 'view-counter', consistency: 'strong' });
  let count = Number(await store.get('total')) || 0;
  if (req.method === 'POST') {
    count += 1;
    await store.set('total', String(count));
  }
  return json({ count });
};
