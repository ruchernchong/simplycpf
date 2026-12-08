/**
 * Cache headers for API routes.
 * Uses aggressive edge caching to prevent CPU spikes from repeated requests.
 *
 * - s-maxage: Cache on Vercel Edge for 1 year
 * - stale-while-revalidate: Serve stale content while revalidating in background
 * - immutable: Content will never change (for truly static data)
 */
export const CACHE_HEADERS = {
  /**
   * For static data that never changes (age groups, ceiling timeline, etc.)
   * Cached indefinitely on edge and in browser.
   */
  immutable: {
    "Cache-Control":
      "public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=31536000, immutable",
  },

  /**
   * For data that depends on query params but is still deterministic.
   * Vercel Edge caches by full URL including query string.
   */
  static: {
    "Cache-Control":
      "public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=31536000",
  },
} as const;

const ONE_YEAR_SECONDS = 31_536_000;

/**
 * Cache headers for responses that depend on the CPF rate table in force.
 * Before a known rate change the response expires at that Singapore midnight,
 * so no cache serves the old table past the boundary. With no change ahead it
 * uses the long `static` policy, without `immutable`, so a deploy that adds a
 * newer table is picked up on revalidation.
 */
export function rateTableCacheHeaders(
  now: Date,
  nextChange: Date | undefined,
): { "Cache-Control": string } {
  if (!nextChange) return CACHE_HEADERS.static;

  const maxAge = Math.max(
    0,
    Math.min(
      ONE_YEAR_SECONDS,
      Math.floor((nextChange.getTime() - now.getTime()) / 1000),
    ),
  );

  return {
    "Cache-Control": `public, max-age=${maxAge}, s-maxage=${maxAge}`,
  };
}
