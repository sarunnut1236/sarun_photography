import type { Metadata } from "next";
import { seoPages, type SeoPageKey } from "../_content/seo-copy";

export const SITE_URL = "https://sarun-photography.vercel.app";
export const SITE_NAME = "Sarun Photography";

export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dkjleico2/image/upload/v1773089164/IMG_5668_p1cuxr.jpg";

export const PORTRAIT_OG_IMAGE =
  "https://res.cloudinary.com/dkjleico2/image/upload/v1796829227/BJ_and_Ly_%E0%B8%96%E0%B9%88%E0%B8%B2%E0%B8%A2%E0%B8%99%E0%B8%AD%E0%B8%81%E0%B8%A3%E0%B8%AD%E0%B8%9A_486_xtjsun.jpg";

export const LANDSCAPE_OG_IMAGE =
  "https://res.cloudinary.com/dkjleico2/image/upload/v1773085054/%E0%B9%84%E0%B8%9F%E0%B8%A5%E0%B8%B2%E0%B8%81%E0%B8%AD%E0%B8%99%E0%B8%B8%E0%B8%AF%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%8A%E0%B8%B2%E0%B8%98%E0%B8%B4%E0%B8%9B%E0%B9%84%E0%B8%95%E0%B8%A2%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B4%E0%B8%942_vmhazp.jpg";

export type SiteLanguage = "en" | "th";

const TRACKING_PARAM_PREFIXES = ["utm_", "fbclid", "gclid", "mc_", "ref"];

export function resolveLanguage(lang: string | undefined): SiteLanguage {
  return lang === "th" ? "th" : "en";
}

export function localizedPath(path: string, lang: SiteLanguage): string {
  const suffix = path === "/" ? "" : path;
  return `/${lang}${suffix}`;
}

export function localizedUrl(path: string, lang: SiteLanguage): string {
  return new URL(localizedPath(path, lang), SITE_URL).toString();
}

export function canonicalUrl(path: string, lang: SiteLanguage): string {
  return localizedUrl(path, lang);
}

export function languageAlternates(path: string): Record<string, string> {
  return {
    en: localizedUrl(path, "en"),
    th: localizedUrl(path, "th"),
    "x-default": localizedUrl(path, "en"),
  };
}

export function stripTrackingParams(url: URL): URL {
  const cleaned = new URL(url.toString());
  [...cleaned.searchParams.keys()].forEach((key) => {
    const lower = key.toLowerCase();
    if (TRACKING_PARAM_PREFIXES.some((prefix) => lower.startsWith(prefix) || lower === prefix)) {
      cleaned.searchParams.delete(key);
    }
  });
  return cleaned;
}

export function buildPageMetadata(
  pageKey: SeoPageKey,
  lang: SiteLanguage,
  path: string,
): Metadata {
  const page = seoPages[pageKey];
  const title = page.title[lang];
  const description = page.description[lang];
  const ogImage = page.ogImage ?? DEFAULT_OG_IMAGE;

  return {
    title: pageKey === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl(path, lang),
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url: localizedUrl(path, lang),
      siteName: SITE_NAME,
      locale: lang === "th" ? "th_TH" : "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: seoPages.home.title.en,
    template: `%s | ${SITE_NAME}`,
  },
  description: seoPages.home.description.en,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_TH",
    siteName: SITE_NAME,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
};
