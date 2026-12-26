export class ApiError extends Error {
  constructor(message: string, readonly field?: 'url' | 'slug', readonly status = 0) {
    super(message);
  }
}

export async function api<T>(path: string, init?: { method?: string; body?: unknown; key?: string }): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method: init?.method ?? 'GET',
      headers: { ...(init?.body ? { 'content-type': 'application/json' } : {}), ...(init?.key ? { 'x-link-key': init.key } : {}) },
      body: init?.body ? JSON.stringify(init.body) : undefined,
    });
  } catch {
    throw new ApiError('We couldn’t connect. Check your internet and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message ?? 'Something went wrong. Try again in a moment.', data.field, res.status);
  return data as T;
}

export const shortUrl = (slug: string) => `https://sinta.li/${slug}`;
export const showUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
