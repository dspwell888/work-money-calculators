import type { MetadataRoute } from "next";

import { LEGAL_UPDATED } from "@/lib/legal";
import { SITE_UPDATED, SITE_URL, TOOLS, toolPath, toolUpdated } from "@/lib/site";

export const dynamic = "force-static";

/** Text pages that belong in the index but are not tools. */
const INFO_PAGES = ["/about/", "/contact/", "/privacy-policy/", "/terms/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const live = TOOLS.filter((t) => !t.comingSoon);
  return [
    { url: `${SITE_URL}/`, lastModified: SITE_UPDATED, priority: 1 },
    ...live.map((t) => ({
      url: `${SITE_URL}${toolPath(t.slug)}`,
      lastModified: toolUpdated(t),
      priority: 0.9,
    })),
    ...INFO_PAGES.map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: LEGAL_UPDATED,
      priority: 0.3,
    })),
  ];
}
