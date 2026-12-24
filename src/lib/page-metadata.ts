import type { Metadata } from "next";

import { SITE_NAME } from "@/lib/site-links";
import { SOCIAL_IMAGE } from "@/lib/social-image";

export interface PageMetadataInput {
  /**
   * The page's own title. The root layout's template adds the site name to a
   * plain string; `{ absolute }` is used as it is (the landing page).
   */
  title: string | { absolute: string };
  description: string;
  /** The page's path as the sitemap lists it: it starts with "/" and has no query, hash or trailing slash. */
  path: string;
}

/**
 * The metadata of a public page: title, description, canonical link and share
 * data. The paths stay relative here; Next.js resolves them against
 * `metadataBase` in the root layout (env.APP_URL), as it does for lessons.
 *
 * A page's `openGraph` and `twitter` replace the root objects instead of
 * merging with them, so the site name, the locale and the image are named again.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  if (!/^\/(?:[^/?#]+(?:\/[^/?#]+)*)?$/.test(path)) {
    throw new Error(`pageMetadata: "${path}" is not a site path such as "/practice/setup"`);
  }
  const shareTitle = typeof title === "string" ? title : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      title: shareTitle,
      description,
      url: path,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
