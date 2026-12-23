import Navbar from "@/components/Navbar";
import SubPageHeader from "@/components/SubPageHeader";
import ProjectGrid from "@/components/ProjectGrid";
import ProjectsV2 from "@/components/ProjectsV2";
import StickyCTA from "@/components/StickyCTA";
import FooterV2 from "@/components/FooterV2";
import { getContent } from "@/lib/content";
import { ui, type Lang } from "@/lib/i18n";

export default async function PortfolioView({ lang }: { lang: Lang }) {
  const content = await getContent(lang);
  const t = ui[lang].portfolioPage;

  return (
    <main>
      <Navbar lang={lang} />
      <SubPageHeader lang={lang}
        eyebrow={t.eyebrow}
        title={
          <>
            {t.lead} <span className="italic text-gold">{t.accent}</span>
          </>
        }
        description={t.body}
      />

      <ProjectGrid lang={lang} items={content.gallery} whatsapp={content.contact.whatsapp} />

      <section className="bg-cream pt-0 pb-6">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="text-clayText text-xs tracking-[0.3em] uppercase mb-3">{ui[lang].projects.eyebrow}</p>
          <h2 className="font-display text-3xl md:text-5xl">
            {ui[lang].projects.lead}{" "}
            <span className="italic text-clayText">{ui[lang].projects.accent}</span>
          </h2>
        </div>
      </section>
      <ProjectsV2 lang={lang} variant="full" items={content.projects} whatsapp={content.contact.whatsapp} />

      <FooterV2 lang={lang} contact={content.contact} youtubeChannelUrl={content.youtubeChannelUrl} developerCreditPrefix={content.developerCreditPrefix} developerCreditName={content.developerCreditName} developerCreditUrl={content.developerCreditUrl} />
      <StickyCTA lang={lang} whatsapp={content.contact.whatsapp} phone={content.contact.phones[0]} />
    </main>
  );
}
