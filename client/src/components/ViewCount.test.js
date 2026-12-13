import { createRoot } from 'react-dom/client';
import { act } from 'react';
import ViewCount, { VIEW_KEY, formatViews, loadViewCount } from './ViewCount';

const ok = (body) => ({ ok: true, json: async () => body });
const ENDPOINT = '/.netlify/functions/views';

beforeEach(() => {
  window.localStorage.clear();
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('formatViews', () => {
  test('formats 1 as singular', () => {
    expect(formatViews(1)).toBe('1 view');
  });

  test('formats 0 as plural', () => {
    expect(formatViews(0)).toBe('0 views');
  });

  test('adds thousands separators', () => {
    expect(formatViews(1284)).toBe('1,284 views');
  });
});

describe('loadViewCount', () => {
  test('first visit of the day POSTs and stamps today', async () => {
    global.fetch.mockResolvedValue(ok({ count: 5 }));
    await expect(loadViewCount()).resolves.toBe(5);
    expect(global.fetch).toHaveBeenCalledWith(ENDPOINT, { method: 'POST' });
    expect(window.localStorage.getItem(VIEW_KEY)).toBe(new Date().toDateString());
  });

  test('same-day visit GETs without re-stamping', async () => {
    window.localStorage.setItem(VIEW_KEY, new Date().toDateString());
    const setItem = jest.spyOn(Storage.prototype, 'setItem');
    global.fetch.mockResolvedValue(ok({ count: 5 }));
    await expect(loadViewCount()).resolves.toBe(5);
    expect(global.fetch).toHaveBeenCalledWith(ENDPOINT, { method: 'GET' });
    expect(setItem).not.toHaveBeenCalled();
  });

  test('stale stamp from another day POSTs', async () => {
    window.localStorage.setItem(VIEW_KEY, 'Thu Jan 01 2026');
    global.fetch.mockResolvedValue(ok({ count: 7 }));
    await expect(loadViewCount()).resolves.toBe(7);
    expect(global.fetch).toHaveBeenCalledWith(ENDPOINT, { method: 'POST' });
    expect(window.localStorage.getItem(VIEW_KEY)).toBe(new Date().toDateString());
  });

  test('returns null and leaves no stamp when fetch rejects', async () => {
    global.fetch.mockRejectedValue(new Error('offline'));
    await expect(loadViewCount()).resolves.toBeNull();
    expect(window.localStorage.getItem(VIEW_KEY)).toBeNull();
  });

  test('returns null and leaves no stamp on a non-ok response', async () => {
    global.fetch.mockResolvedValue({ ok: false, json: async () => ({ count: 5 }) });
    await expect(loadViewCount()).resolves.toBeNull();
    expect(window.localStorage.getItem(VIEW_KEY)).toBeNull();
  });

  test('returns null when the body is not JSON', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => {
        throw new SyntaxError('x');
      },
    });
    await expect(loadViewCount()).resolves.toBeNull();
    expect(window.localStorage.getItem(VIEW_KEY)).toBeNull();
  });

  test.each([[{}], [{ count: '5' }], [{ count: 1.5 }], [{ count: -1 }], [{ count: null }]])(
    'returns null and leaves no stamp for an invalid count %j',
    async (body) => {
      global.fetch.mockResolvedValue(ok(body));
      await expect(loadViewCount()).resolves.toBeNull();
      expect(window.localStorage.getItem(VIEW_KEY)).toBeNull();
    }
  );

  test('returns null without fetching when localStorage throws', async () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    await expect(loadViewCount()).resolves.toBeNull();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test('returns null when setItem throws after a successful POST', async () => {
    global.fetch.mockResolvedValue(ok({ count: 5 }));
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    await expect(loadViewCount()).resolves.toBeNull();
  });
});

describe('ViewCount', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  test('renders the formatted count', async () => {
    global.fetch.mockResolvedValue(ok({ count: 1284 }));
    await act(async () => {
      root.render(<ViewCount />);
    });
    expect(container.textContent).toBe('· 1,284 views');
    const outer = container.firstChild;
    expect(outer.className).toContain('hidden');
    expect(outer.className).toContain('sm:inline');
    expect(outer.firstChild.getAttribute('aria-hidden')).toBe('true');
  });

  test('renders nothing when the request fails', async () => {
    global.fetch.mockRejectedValue(new Error('offline'));
    await act(async () => {
      root.render(<ViewCount />);
    });
    expect(container.innerHTML).toBe('');
  });

  test('renders nothing before the request settles', async () => {
    global.fetch.mockReturnValue(new Promise(() => {}));
    await act(async () => {
      root.render(<ViewCount />);
    });
    expect(container.innerHTML).toBe('');
  });
});
