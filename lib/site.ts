// Canonical production origin. Used for SEO (canonical URLs, sitemap, structured data),
// so it is fixed rather than derived from the deployment's URL.
export const SITE_URL = "https://michaelferreira.me";

export function getSiteUrl(): string {
    const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
    if (explicit) {
        return explicit;
    }
    if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL}`;
    }
    return "http://localhost:3000";
}
