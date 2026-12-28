import type { NextRequest } from "next/server";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, RateLimitEntry>();
const MAX_MEMORY_ENTRIES = 5000;

export function getClientIp(request: NextRequest): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

/**
 * Verifies browser POST requests come from the same host (CSRF / third-party abuse guard).
 */
export function verifySameOrigin(request: NextRequest): boolean {
  const expectedHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  ).toLowerCase();

  if (!expectedHost) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  // Allow non-browser local dev tests without Origin/Referer; block bare cross-site probes in prod
  return process.env.NODE_ENV !== "production";
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfter: number;
}

/**
 * Distributed Upstash Redis rate limiter when configured, with bounded per-instance fallback.
 */
export async function checkRateLimit(
  bucketKey: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const cleanUrl = redisUrl.replace(/\/+$/, "");
      const res = await fetch(`${cleanUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", bucketKey],
          ["EXPIRE", bucketKey, windowSeconds, "NX"],
          ["TTL", bucketKey],
        ]),
        cache: "no-store",
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data?.[0]?.result ?? 1);
        const ttl = Math.max(1, Number(data?.[2]?.result ?? windowSeconds));
        return {
          allowed: count <= limit,
          retryAfter: count <= limit ? 0 : ttl,
        };
      }
    } catch (err) {
      console.warn("Upstash rate limit error, falling back to memory store:", err);
    }
  }

  const now = Date.now();
  const windowMs = windowSeconds * 1000;

  if (memoryStore.size >= MAX_MEMORY_ENTRIES) {
    for (const [k, entry] of memoryStore.entries()) {
      if (entry.resetAt <= now) {
        memoryStore.delete(k);
      }
    }
    if (memoryStore.size >= MAX_MEMORY_ENTRIES) {
      const oldestKey = memoryStore.keys().next().value;
      if (oldestKey) memoryStore.delete(oldestKey);
    }
  }

  const current = memoryStore.get(bucketKey);
  if (!current || current.resetAt <= now) {
    memoryStore.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  current.count += 1;
  const allowed = current.count <= limit;
  const retryAfter = allowed
    ? 0
    : Math.max(1, Math.ceil((current.resetAt - now) / 1000));

  return { allowed, retryAfter };
}
