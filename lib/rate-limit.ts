interface RateEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateEntry>();
let nextCleanup = 0;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * In-memory fixed-window rate limiter keyed by client IP and route bucket.
 */
export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 60_000
): RateLimitResult {
  const now = Date.now();
  if (store.size >= 2000 && now >= nextCleanup) {
    nextCleanup = now + 30_000;
    for (const [entryKey, entry] of store.entries()) {
      if (entry.resetAt <= now) {
        store.delete(entryKey);
      }
    }
  }

  const current = store.get(key);
  if (!current || current.resetAt <= now) {
    if (!current && store.size >= 10000) store.delete(store.keys().next().value!);
    store.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  store.set(key, current);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - current.count),
    retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

const ALLOWED_HOSTNAMES = new Set([
  'islamtebyan.com',
  'www.islamtebyan.com',
  ...(process.env.NODE_ENV === 'production' ? [] : ['localhost', '127.0.0.1']),
]);

/**
 * Verify browser Origin/Referer when present to reject unauthorized cross-site POSTs.
 */
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    if (ALLOWED_HOSTNAMES.has(parsed.hostname)) return true;
    if (parsed.hostname === process.env.VERCEL_URL || parsed.origin === new URL(request.url).origin) return true;
    return false;
  } catch {
    return false;
  }
}
