import { cache } from "react";
import * as queries from "@/sanity/lib/queries";
import * as staticData from "@/lib/data";
import { toEnglish } from "@/lib/contentEnglish";
import { keralaGallery, keralaProjects } from "@/lib/keralaWork";
import type { Lang } from "@/lib/i18n";

// The single place the rest of the app asks for content. Every field is
// resolved here: try Sanity, fall back to lib/data.ts's static content on any
// error (unconfigured project, network issue, empty dataset) or when a
// document/collection simply hasn't been created in Studio yet. Nothing
// downstream needs to know or care which source it actually came from.
//
// Wrapped in React's cache() so calling getContent() from multiple Server
// Components in the same request (layout, page, nested pages) only hits
// Sanity once.

async function safe<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch (err) {
    // Log in production too, otherwise a broken Sanity connection just looks
    // like "new content isn't showing up" (static fallback is used silently).
    console.error("[sanity] fetch failed, using static fallback:", err);
    return null;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// `override` comes from an untyped `client.fetch()` call (effectively
// `unknown`); accept it loosely and merge whatever fields it has over
// `fallback`'s concrete shape, skipping anything null/unset — recursively,
// so a nested object (e.g. `contact.hours`) falls back field-by-field too.
// Filling in just `hours.days` in Studio and leaving `open`/`close` blank
// still shows the code defaults for those two, not a blank/missing value.
function mergeDefined<T>(fallback: T, override: unknown): T {
  if (!isPlainObject(fallback) || !isPlainObject(override)) return fallback;
  const result: Record<string, unknown> = { ...fallback };
  for (const key of Object.keys(override)) {
    const value = override[key];
    if (value === null || value === undefined) continue;
    const fallbackValue = (fallback as Record<string, unknown>)[key];
    result[key] =
      isPlainObject(fallbackValue) && isPlainObject(value)
        ? mergeDefined(fallbackValue, value)
        : value;
  }
  return result as T;
}

// `list` comes from an untyped `client.fetch()` call (effectively `unknown`);
// accept it loosely and always resolve to `fallback`'s concrete shape.
function pickList<T>(list: unknown, fallback: T[]): T[] {
  const value = list as T[] | null | undefined;
  return value && value.length > 0 ? value : fallback;
}

// CMS text written before the Kerala studio opened (December 2026). Sanity wins
// over lib/data.ts, so without this the site would still say "opening soon".
// Once these are corrected in Studio, the entries no longer match anything and
// this can be deleted.
const OUTDATED_CMS_TEXT: Record<string, string> = {
  "Decorcity Vision · Bhilai, Durg, Rajnandgaon & Raipur":
    "Decorcity Vision · Bhilai, Durg, Rajnandgaon, Raipur & Trivandrum",
  "Ab Kerala Mein Bhi Available": "Ab Trivandrum, Kerala Mein Bhi Open",
  "Abhi hum Bhilai, Chhattisgarh mein based hain aur Kerala mein bhi projects kar chuke hain. Kerala mein hamara poora studio jald hi shuru ho raha hai.":
    "Haan. Bhilai studio se hum Durg, Rajnandgaon aur Raipur mein kaam karte hain, aur ab Vellaikadavu, Trivandrum (Kerala) mein bhi hamara studio open hai.",
};

function replaceOutdated<T>(value: T): T {
  if (typeof value === "string") return (OUTDATED_CMS_TEXT[value.trim()] ?? value) as T;
  if (Array.isArray(value)) return value.map(replaceOutdated) as T;
  if (!isPlainObject(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replaceOutdated(v)])) as T;
}

const getSourceContent = cache(async function getSourceContent() {
  const [
    siteSettings,
    hero,
    budgetConfig,
    trustPoints,
    services,
    serviceCatalog,
    differentiators,
    processSteps,
    testimonials,
    teamMembers,
    gallery,
    projects,
    faqs,
    youtubeVideos,
    jobOpenings,
  ] = await Promise.all([
    safe(queries.getSiteSettings()),
    safe(queries.getHero()),
    safe(queries.getBudgetConfig()),
    safe(queries.getTrustPoints()),
    safe(queries.getServices()),
    safe(queries.getServiceCatalog()),
    safe(queries.getDifferentiators()),
    safe(queries.getProcessSteps()),
    safe(queries.getTestimonials()),
    safe(queries.getTeamMembers()),
    safe(queries.getGallery()),
    safe(queries.getProjects()),
    safe(queries.getFaqs()),
    safe(queries.getYoutubeVideos()),
    safe(queries.getJobOpenings()),
  ]);

  const settings = siteSettings as {
    serviceAreas?: string[];
    youtubeChannelUrl?: string;
    developerCreditPrefix?: string;
    developerCreditName?: string;
    developerCreditUrl?: string;
    seo?: { keywords?: string[] };
  } | null;

  const contact = mergeDefined(staticData.contact, siteSettings);
  const serviceAreas = pickList(settings?.serviceAreas, staticData.serviceAreas);
  const youtubeChannelUrl = settings?.youtubeChannelUrl || staticData.youtubeChannelUrl;
  const developerCreditPrefix = settings?.developerCreditPrefix || staticData.developerCreditPrefix;
  const developerCreditName = settings?.developerCreditName || staticData.developerCreditName;
  const developerCreditUrl = settings?.developerCreditUrl || staticData.developerCreditUrl;
  const seoKeywords = pickList(settings?.seo?.keywords, staticData.seoKeywords);

  const heroContent = mergeDefined(staticData.heroContent, hero);

  return replaceOutdated({
    contact,
    serviceAreas,
    youtubeChannelUrl,
    developerCreditPrefix,
    developerCreditName,
    developerCreditUrl,
    seoKeywords,
    hero: heroContent,
    budgetConfig: (budgetConfig as typeof staticData.budgetConfig | null) ?? staticData.budgetConfig,
    trustPoints: pickList(trustPoints, staticData.trustPoints),
    services: pickList(services, [...staticData.servicesV2]),
    serviceCatalog: pickList(serviceCatalog, staticData.serviceCatalog.map((c) => ({ ...c, items: [...c.items] }))),
    differentiators: pickList(differentiators, staticData.differentiators),
    processSteps: pickList(processSteps, staticData.processSteps),
    testimonials: pickList(testimonials, staticData.testimonials),
    teamMembers: pickList(teamMembers, staticData.team),
    gallery: pickList(gallery, staticData.gallery),
    projects: pickList(projects, staticData.projectsV2),
    faqs: pickList(faqs, staticData.faqs),
    youtubeVideos: pickList(youtubeVideos, staticData.youtubeVideos),
    jobOpenings: pickList(jobOpenings, staticData.jobOpenings),
  });
});

// Sanity's base fields hold the Hinglish text; English is resolved on top of
// them (see lib/contentEnglish.ts).
export const getContent = cache(async function getContent(lang: Lang) {
  const source = await getSourceContent();
  const content = lang === "en" ? toEnglish(source) : source;
  // Kerala studio work leads the gallery and project lists. The About section
  // keeps its CMS photo (4th gallery item), so it is picked before merging.
  return {
    ...content,
    aboutImage: content.gallery[3],
    gallery: [...keralaGallery(lang), ...content.gallery],
    projects: [...keralaProjects(lang), ...content.projects],
  };
});

export type Content = Awaited<ReturnType<typeof getContent>>;
