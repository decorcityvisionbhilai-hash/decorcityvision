import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import SubPageHeader from "@/components/SubPageHeader";
import ServicesV2 from "@/components/ServicesV2";
import ProjectsV2 from "@/components/ProjectsV2";
import FAQ from "@/components/FAQ";
import FooterV2 from "@/components/FooterV2";
import StickyCTA from "@/components/StickyCTA";
import StudioCard, { bhilaiStudio } from "@/components/StudioCard";
import { cities, cityPath, getCity, keralaStudio } from "@/lib/cities";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/data";
import { localePath, ui, type Lang } from "@/lib/i18n";

export default async function CityView({ slug, lang }: { slug: string; lang: Lang }) {
  const city = getCity(slug);
  if (!city) notFound();

  const content = await getContent(lang);
  const { contact } = content;
  const t = ui[lang].cityPage;
  const copy = city.copy[lang];
  const pageUrl = `${siteUrl}${localePath(cityPath(slug), lang)}`;

  const isKerala = city.studio === "kerala";
  const studio = isKerala ? keralaStudio : bhilaiStudio(contact);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${copy.headline} ${copy.headlineAccent}`.replace(/\.$/, ""),
        serviceType: "Interior design",
        description: copy.metaDescription,
        url: pageUrl,
        areaServed: {
          "@type": city.placeType,
          name: city.name,
          containedInPlace: { "@type": "Place", name: city.region },
        },
        provider: { "@id": `${siteUrl}/${isKerala ? "#kerala-studio" : "#business"}` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: ui[lang].nav.home,
            item: `${siteUrl}${localePath("/", lang)}`,
          },
          { "@type": "ListItem", position: 2, name: city.name, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        // Content is static (lib/cities.ts) — no user input reaches this JSON.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar lang={lang} />
      <SubPageHeader
        lang={lang}
        eyebrow={`${city.name}, ${city.region}`}
        title={
          <>
            {copy.headline} <span className="italic text-gold">{copy.headlineAccent}</span>
          </>
        }
        description={copy.summary}
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl leading-tight md:text-4xl">{copy.introTitle}</h2>
            {copy.intro.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-sm leading-relaxed text-ink/70 md:text-base">
                {paragraph}
              </p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-ink transition hover:brightness-95"
              >
                <MessageCircle size={17} /> {t.consult}
              </a>
              <a
                href={`tel:${contact.phones[0].replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink/40"
              >
                <Phone size={16} /> {contact.phones[0]}
              </a>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {copy.points.map((point) => (
              <div key={point.title} className="rounded-2xl border border-ink/5 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesV2 lang={lang} services={content.services} whatsapp={contact.whatsapp} />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-3xl leading-tight md:text-4xl">{t.areas(city.name)}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {city.areas.map((area) => (
                <li key={area} className="rounded-full bg-clay/10 px-4 py-2 text-sm text-clayText">
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink/70">{t.areasNote}</p>

            <h3 className="mt-10 font-display text-xl">{t.otherCities}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {cities
                .filter((other) => other.slug !== slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={localePath(cityPath(other.slug), lang)}
                      className="text-clayText underline decoration-clay/40 underline-offset-4 hover:decoration-clay"
                    >
                      {other.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <StudioCard
            lang={lang}
            studio={studio}
            contact={contact}
            title={city.hasStudio ? undefined : t.nearestStudio}
          />
        </div>
      </section>

      <ProjectsV2
        lang={lang}
        items={[...content.projects].sort(
          (a, b) =>
            Number(!!b.location?.includes("Kerala") === isKerala) -
            Number(!!a.location?.includes("Kerala") === isKerala),
        )}
        whatsapp={contact.whatsapp}
      />
      <FAQ lang={lang} faqs={copy.faqs} whatsapp={contact.whatsapp} />

      <FooterV2
        lang={lang}
        contact={contact}
        youtubeChannelUrl={content.youtubeChannelUrl}
        developerCreditPrefix={content.developerCreditPrefix}
        developerCreditName={content.developerCreditName}
        developerCreditUrl={content.developerCreditUrl}
      />
      <StickyCTA lang={lang} whatsapp={contact.whatsapp} phone={contact.phones[0]} />
    </main>
  );
}
