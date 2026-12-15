/**
 * National metrics API origin (no trailing slash).
 *
 * Default is same-origin `/national-api` — Vite `dev-proxy/proxy-table` (and
 * prod reverse-proxy) forward that prefix. Rewrite `/national-api` → `/api` so
 * paths like `/metrics/...` hit the shared metrics host. Prefix avoids
 * colliding with the SPA `/metrics` (GDL) route. Optional absolute
 * `VITE_NATIONAL_API_URL` bypasses the proxy (include `/api` in that origin
 * when the host serves metrics under `/api`).
 */
export function nationalApiOrigin(): string {
  const configured = import.meta.env.VITE_NATIONAL_API_URL?.replace(/\/$/, '');
  if (configured) {
    return configured;
  }
  return '/national-api';
}

/**
 * Unused keys drop after this window. A remount within it reuses the cache
 * and does not refetch. After it, the next hook mount refetches.
 */
export const NATIONAL_QUERY_STALE_MS = 5 * 60 * 1000;

/**
 * In-flight GETs this tab may open. Under the API `pool_size` of 10 so one
 * browser cannot fill the process; HTTP/2 would otherwise dump every query
 * at once.
 */
export const NATIONAL_FETCH_CONCURRENCY = 6;

/**
 * Abort the HTTP call just after the API statement timeout (30s).
 * The slot is released in `finally` so a hung request does not jam the queue.
 */
export const NATIONAL_FETCH_TIMEOUT_MS = 35_000;

const RETRY_BASE_MS = 400;
const RETRY_JITTER_MS = 200;
/** Extra attempts after the first 503. */
const BUSY_RETRIES = 3;
/** Extra attempts after the first 500 or network failure. */
const UNEXPECTED_RETRIES = 2;

type SlotWaiter = {
  resolve: () => void;
  reject: (reason: unknown) => void;
};

let inFlight = 0;
const waiters: SlotWaiter[] = [];

/**
 * Failed National GET.
 * 404/422 are missing or invalid params — do not retry.
 * 503 is admission (`busy`) — retry with backoff.
 * Other statuses are unexpected.
 * `detail` is the FastAPI error body when present (string or JSON-serialized).
 */
export class NationalApiError extends Error {
  readonly status: number;
  readonly path: string;
  readonly detail: string | null;

  constructor(status: number, path: string, detail: string | null = null) {
    const suffix = detail ? `: ${detail}` : '';
    super(`National API ${status} for ${path}${suffix}`);
    this.name = 'NationalApiError';
    this.status = status;
    this.path = path;
    this.detail = detail;
  }
}

async function readNationalApiErrorDetail(response: Response): Promise<string | null> {
  try {
    const body: unknown = await response.json();
    if (body && typeof body === 'object' && 'detail' in body) {
      const detail = (body as { detail: unknown }).detail;
      if (typeof detail === 'string') {
        return detail;
      }
      return JSON.stringify(detail);
    }
  } catch {
    /* non-JSON error bodies stay null */
  }
  return null;
}

function abortError(signal?: AbortSignal): DOMException {
  if (signal?.reason instanceof DOMException) {
    return signal.reason;
  }
  return new DOMException('The operation was aborted.', 'AbortError');
}

function acquireNationalFetchSlot(signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(abortError(signal));
  }
  if (inFlight < NATIONAL_FETCH_CONCURRENCY) {
    inFlight += 1;
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      const index = waiters.indexOf(waiter);
      if (index >= 0) {
        waiters.splice(index, 1);
      }
      reject(abortError(signal));
    };
    const waiter: SlotWaiter = {
      resolve: () => {
        signal?.removeEventListener('abort', onAbort);
        inFlight += 1;
        resolve();
      },
      reject,
    };
    waiters.push(waiter);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function releaseNationalFetchSlot(): void {
  inFlight = Math.max(0, inFlight - 1);
  waiters.shift()?.resolve();
}

/** Drop in-flight accounting and reject queued waiters (tests or remount cleanup). */
export function resetNationalFetchQueue(): void {
  inFlight = 0;
  const pending = waiters.splice(0, waiters.length);
  for (const waiter of pending) {
    waiter.reject(abortError());
  }
}

function nationalFetchSignal(input?: AbortSignal): AbortSignal {
  const timeout = AbortSignal.timeout(NATIONAL_FETCH_TIMEOUT_MS);
  return input ? AbortSignal.any([input, timeout]) : timeout;
}

/**
 * Retry 503 three times, 500 and network twice. 404/422 never retry — those
 * are missing units or bad params, not a full pool.
 */
export function nationalQueryRetry(failureCount: number, error: Error): boolean {
  if (error instanceof NationalApiError) {
    if (error.status === 404 || error.status === 422) {
      return false;
    }
    if (error.status === 503) {
      return failureCount < BUSY_RETRIES;
    }
    return failureCount < UNEXPECTED_RETRIES;
  }
  return failureCount < UNEXPECTED_RETRIES;
}

/** Exponential backoff from 400ms, plus 0–200ms jitter so tabs do not align. */
export function nationalQueryRetryDelay(failureCount: number): number {
  const jitter = Math.floor(Math.random() * RETRY_JITTER_MS);
  return RETRY_BASE_MS * 2 ** failureCount + jitter;
}

/**
 * Cache + retry for every National GET.
 * The fetch queue caps in-flight work; retries are safe because they rejoin
 * that queue instead of stampeding the pool.
 */
export const NATIONAL_QUERY_CACHE = {
  staleTime: NATIONAL_QUERY_STALE_MS,
  gcTime: NATIONAL_QUERY_STALE_MS,
  retry: nationalQueryRetry,
  retryDelay: nationalQueryRetryDelay,
} as const;

/**
 * Shared TanStack defaults for metric/geo queries (`useNationalQuery`).
 * Does **not** keep previous-key rows while a new key fetches — Absolute /
 * Percentage (and other unit) switches must not paint old values under a new
 * domain. Unused keys still drop after `gcTime`. Same-key background refetch
 * still retains settled data (TanStack default).
 */
export const NATIONAL_QUERY_OPTIONS = {
  ...NATIONAL_QUERY_CACHE,
} as const;

/** Absolute national API URL. `path` may start with `/`. */
export function nationalApiPath(path: string): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${nationalApiOrigin()}${suffix}`;
}

/**
 * JSON GET against the national API.
 * Takes a fetch slot, aborts after `NATIONAL_FETCH_TIMEOUT_MS`, and throws
 * `NationalApiError` when the response is not ok.
 */
export async function fetchNationalJson<T>(path: string, init?: RequestInit): Promise<T> {
  const callerSignal = init?.signal ?? undefined;
  await acquireNationalFetchSlot(callerSignal);
  try {
    const response = await fetch(nationalApiPath(path), {
      ...init,
      signal: nationalFetchSignal(callerSignal),
    });
    if (!response.ok) {
      const detail = await readNationalApiErrorDetail(response);
      throw new NationalApiError(response.status, path, detail);
    }
    return (await response.json()) as T;
  } finally {
    releaseNationalFetchSlot();
  }
}
