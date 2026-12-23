import Navbar from "@/components/Navbar";
import SubPageHeader from "@/components/SubPageHeader";
import CareerListings from "@/components/CareerListings";
import StickyCTA from "@/components/StickyCTA";
import FooterV2 from "@/components/FooterV2";
import { getContent } from "@/lib/content";
import { ui, type Lang } from "@/lib/i18n";

export default async function CareersView({ lang }: { lang: Lang }) {
  const content = await getContent(lang);
  const t = ui[lang].careersPage;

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

      <CareerListings lang={lang}
        jobs={content.jobOpenings}
        careersEmail={content.contact.careersEmail}
        whatsapp={content.contact.whatsapp}
      />

      <FooterV2 lang={lang}
        contact={content.contact}
        youtubeChannelUrl={content.youtubeChannelUrl}
        developerCreditPrefix={content.developerCreditPrefix}
        developerCreditName={content.developerCreditName}
        developerCreditUrl={content.developerCreditUrl}
      />
      <StickyCTA lang={lang} whatsapp={content.contact.whatsapp} phone={content.contact.phones[0]} />
    </main>
  );
}
