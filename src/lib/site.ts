/**
 * Canonical site URL, resolved for every environment:
 * 1. NEXT_PUBLIC_SITE_URL (set this to your custom domain in prod)
 * 2. Vercel's production URL (auto-provided on Vercel)
 * 3. localhost for local dev
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");