import type { MetadataRoute } from "next";
import { cities, cityPath } from "@/lib/cities";
import { siteUrl } from "@/lib/data";
import { localePath, type Lang } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/portfolio", "/services", "/careers", ...cities.map((c) => cityPath(c.slug))];
  const languages: Lang[] = ["en", "hi"];
  const url = (route: string, lang: Lang) => `${siteUrl}${localePath(route, lang)}`.replace(/\/$/, "");

  return languages.flatMap((lang) =>
    routes.map((route) => ({
      url: url(route, lang),
      changeFrequency: "weekly" as const,
      priority: (route === "/" ? 1 : 0.8) - (lang === "hi" ? 0.2 : 0),
      alternates: { languages: { en: url(route, "en"), "hi-Latn": url(route, "hi") } },
    }))
  );
}
