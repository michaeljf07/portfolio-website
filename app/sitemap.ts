import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL, priority: 1 },
        { url: `${SITE_URL}/work`, priority: 0.8 },
        { url: `${SITE_URL}/life`, priority: 0.5 },
    ];
}
