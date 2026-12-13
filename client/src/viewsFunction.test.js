import { getStore } from '@netlify/blobs';
import handler from '../netlify/functions/views.mjs';

jest.mock('@netlify/blobs', () => ({ getStore: jest.fn() }), { virtual: true });

let data;
beforeEach(() => {
  data = {};
  global.Response = class {
    constructor(body, init) {
      this.body = body;
      this.status = init.status;
      this.headers = init.headers;
    }
  };
  getStore.mockReturnValue({
    get: async (key) => (key in data ? data[key] : null),
    set: async (key, value) => {
      data[key] = value;
    },
  });
});

const call = async (method) => {
  const res = await handler({ method });
  return { res, body: JSON.parse(res.body) };
};

test('GET on an empty store returns 0 and writes nothing', async () => {
  const { res, body } = await call('GET');
  expect(res.status).toBe(200);
  expect(body).toEqual({ count: 0 });
  expect(data).toEqual({});
});

test('POST on an empty store returns 1 and stores "1"', async () => {
  const { res, body } = await call('POST');
  expect(res.status).toBe(200);
  expect(body).toEqual({ count: 1 });
  expect(data.total).toBe('1');
});

test('POST increments an existing total', async () => {
  data.total = '41';
  const { body } = await call('POST');
  expect(body).toEqual({ count: 42 });
  expect(data.total).toBe('42');
});

test('GET returns the existing total without incrementing', async () => {
  data.total = '41';
  const { body } = await call('GET');
  expect(body).toEqual({ count: 41 });
  expect(data.total).toBe('41');
});

test('two POSTs then a GET return 1, 2, 2', async () => {
  const counts = [];
  for (const m of ['POST', 'POST', 'GET']) counts.push((await call(m)).body.count);
  expect(counts).toEqual([1, 2, 2]);
});

test('uses the view-counter store with strong consistency', async () => {
  await call('GET');
  expect(getStore).toHaveBeenCalledWith({ name: 'view-counter', consistency: 'strong' });
});

test.each(['PUT', 'DELETE', 'PATCH', 'OPTIONS'])(
  'rejects %s with 405 and does not touch the store',
  async (method) => {
    const { res, body } = await call(method);
    expect(res.status).toBe(405);
    expect(body).toEqual({ error: 'Method not allowed' });
    expect(getStore).not.toHaveBeenCalled();
  }
);

test('sends JSON and no-store headers', async () => {
  const { res } = await call('GET');
  expect(res.headers).toEqual({ 'content-type': 'application/json', 'cache-control': 'no-store' });
});

test('treats a corrupt stored value as 0', async () => {
  data.total = 'abc';
  const { body } = await call('GET');
  expect(body).toEqual({ count: 0 });
});
