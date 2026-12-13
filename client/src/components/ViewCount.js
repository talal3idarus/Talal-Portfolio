import { useEffect, useState } from 'react';

export const VIEW_KEY = 'views-counted';
const ENDPOINT = '/.netlify/functions/views';

export function formatViews(count) {
  return `${count.toLocaleString('en-US')} ${count === 1 ? 'view' : 'views'}`;
}

// Resolves to null on any failure, so the header simply shows no count.
export async function loadViewCount() {
  try {
    const today = new Date().toDateString();
    const counted = window.localStorage.getItem(VIEW_KEY) === today;
    const res = await fetch(ENDPOINT, { method: counted ? 'GET' : 'POST' });
    if (!res.ok) return null;
    const { count } = await res.json();
    if (!Number.isInteger(count) || count < 0) return null;
    if (!counted) window.localStorage.setItem(VIEW_KEY, today);
    return count;
  } catch (error) {
    return null;
  }
}

export default function ViewCount() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    loadViewCount().then(setCount);
  }, []);

  if (count === null) return null;
  return (
    <span className="ml-2 hidden text-xs tabular-nums text-faint sm:inline">
      <span aria-hidden="true">· </span>{formatViews(count)}
    </span>
  );
}
