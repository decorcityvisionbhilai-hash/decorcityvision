import Navbar from "@/components/Navbar";
import { MessageCircle, Images, Palmtree } from "lucide-react";
import ScrollExpandHero from "@/components/ScrollExpandHero";
import About from "@/components/About";
import ServicesV2 from "@/components/ServicesV2";
import Differentiators from "@/components/Differentiators";
import ProjectGrid from "@/components/ProjectGrid";
import ProjectsV2 from "@/components/ProjectsV2";
import KeralaBanner from "@/components/KeralaBanner";
import TestimonialsV2 from "@/components/TestimonialsV2";
import Team from "@/components/Team";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import AboutBanner from "@/components/AboutBanner";
import YouTubeTeaser from "@/components/YouTubeTeaser";
import InquiryV2 from "@/components/InquiryV2";
import StickyCTA from "@/components/StickyCTA";
import FooterV2 from "@/components/FooterV2";
import { getContent } from "@/lib/content";
import { type Lang } from "@/lib/i18n";

export default async function HomeView({ lang }: { lang: Lang }) {
  const content = await getContent(lang);
  const { hero } = content;

  return (
    <main>
      <Navbar lang={lang} />
      <ScrollExpandHero
        mediaType={hero.mediaType}
        bgImageSrc={hero.backgroundImage}
        mediaSrc={hero.mediaType === "video" ? hero.media ?? hero.backgroundImage : hero.mediaImage ?? hero.backgroundImage}
        posterSrc={hero.mediaPoster ?? undefined}
        eyebrow={hero.eyebrow}
        titleLead={hero.titleLead}
        titleAccent={hero.titleAccent}
        scrollHint={hero.scrollHint}
      >
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-moss/40 bg-moss/20 px-4 py-1.5 text-xs font-medium text-cream md:text-sm">
            <Palmtree size={14} /> {hero.badgeText}
          </span>
          <p className="text-white/85 text-lg md:text-xl">{hero.subtitle}</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#gallery"
              className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 bg-white text-ink font-medium px-8 py-4 rounded-full text-base hover:bg-gold transition-colors duration-300"
            >
              <Images size={18} /> {hero.galleryCtaLabel}
            </a>
            <a
              href={content.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 bg-[#25D366] text-ink font-medium px-8 py-4 rounded-full text-base hover:brightness-95 transition"
            >
              <MessageCircle size={20} /> {hero.whatsappCtaLabel}
            </a>
          </div>
        </div>
      </ScrollExpandHero>
      <About lang={lang}
        image={content.aboutImage}
        whatsapp={content.contact.whatsapp}
        callAvailability={content.contact.callAvailability}
      />
      <ServicesV2 lang={lang} services={content.services} whatsapp={content.contact.whatsapp} />
      <Differentiators lang={lang} items={content.differentiators} whatsapp={content.contact.whatsapp} />
      <ProjectGrid lang={lang} items={content.gallery} whatsapp={content.contact.whatsapp} />
      <ProjectsV2 lang={lang} items={content.projects} whatsapp={content.contact.whatsapp} />
      <KeralaBanner lang={lang} whatsapp={content.contact.whatsapp} />
      <TestimonialsV2 lang={lang} items={content.testimonials} whatsapp={content.contact.whatsapp} />
      <Team lang={lang} members={content.teamMembers} whatsapp={content.contact.whatsapp} />
      <Process lang={lang} steps={content.processSteps} whatsapp={content.contact.whatsapp} />
      <FAQ lang={lang} faqs={content.faqs} whatsapp={content.contact.whatsapp} />
      <AboutBanner lang={lang} trustPoints={content.trustPoints} contact={content.contact} />
      <YouTubeTeaser lang={lang} videos={content.youtubeVideos} channelUrl={content.youtubeChannelUrl} />
      <InquiryV2 lang={lang}
        contact={content.contact}
        services={content.services}
        catalog={content.serviceCatalog}
        budget={content.budgetConfig}
      />
      <FooterV2 lang={lang} contact={content.contact} youtubeChannelUrl={content.youtubeChannelUrl} developerCreditPrefix={content.developerCreditPrefix} developerCreditName={content.developerCreditName} developerCreditUrl={content.developerCreditUrl} />
      <StickyCTA lang={lang} whatsapp={content.contact.whatsapp} phone={content.contact.phones[0]} />
    </main>
  );
}
