import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cityPath, getCity } from "@/lib/cities";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/data";
import { localeAlternates, localePath, ui, type Dictionary, type Lang } from "@/lib/i18n";

function buildMetadata(page: {
  title: string;
  description: string;
  keywords: string[];
  path: string;
  lang: Lang;
}): Metadata {
  const { title, description, keywords, path, lang } = page;
  return {
    // Titles already include the brand name, so skip the layout's template.
    title: { absolute: title },
    description,
    keywords,
    alternates: localeAlternates(path, lang),
    // Next replaces (not merges) the layout's openGraph/twitter objects, so
    // these have to be complete.
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Decorcity Vision",
      url: `${siteUrl}${localePath(path, lang)}`,
      title,
      description,
      images: [{ url: "/logo-full.png", width: 1376, height: 435, alt: "Decorcity Vision" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/logo-full.png"] },
  };
}

export async function pageMetadata(
  page: keyof Dictionary["meta"],
  path: string,
  lang: Lang
): Promise<Metadata> {
  const content = await getContent(lang);
  return buildMetadata({ ...ui[lang].meta[page], keywords: content.seoKeywords, path, lang });
}

export function cityMetadata(slug: string, lang: Lang): Metadata {
  const city = getCity(slug);
  if (!city) notFound();
  const { metaTitle, metaDescription } = city.copy[lang];
  return buildMetadata({
    title: metaTitle,
    description: metaDescription,
    keywords: city.keywords,
    path: cityPath(slug),
    lang,
  });
}
