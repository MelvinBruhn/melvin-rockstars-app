/**
 * Resolve the canonical site URL.
 *
 * Order of preference:
 *  1. SITE_URL — explicit override, set this in production for stable absolute URLs.
 *  2. VERCEL_PROJECT_PRODUCTION_URL — Vercel-set production hostname.
 *  3. VERCEL_URL — Vercel-set preview hostname.
 *  4. http://localhost:3000 — local development fallback.
 */
export function getSiteUrl(): string {
  const explicit = process.env.SITE_URL;
  if (explicit) return ensureProtocol(explicit);

  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (prod) return `https://${prod}`;

  const preview = process.env.VERCEL_URL;
  if (preview) return `https://${preview}`;

  return "http://localhost:3000";
}

function ensureProtocol(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}
