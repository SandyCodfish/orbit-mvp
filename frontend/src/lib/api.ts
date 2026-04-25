async function http<TIn, TOut>(method: 'GET'|'POST', path: string, body?: TIn): Promise<TOut> {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} failed: ${res.status}`);
  return res.json() as Promise<TOut>;
}
export const api = {
  get: <T>(p: string) => http<undefined, T>('GET', p),
  post: <I, T>(p: string, body: I) => http<I, T>('POST', p, body),
  beacon: (path: string, payload: unknown) => {
    const blob = new Blob([JSON.stringify(payload)], { type: 'text/plain' });
    return navigator.sendBeacon(`/api${path}`, blob);
  },
};
