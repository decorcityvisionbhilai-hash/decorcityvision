import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone, PhoneCall } from "lucide-react";
import type { contact as staticContact } from "@/lib/data";
import { ui, type Lang } from "@/lib/i18n";

export type Studio = { name: string; address: string; mapEmbedUrl: string; mapUrl: string };

/** The Bhilai studio's details live in contact (Sanity); Kerala's are in lib/cities.ts. */
export function bhilaiStudio(contact: typeof staticContact): Studio {
  return {
    name: "Bhilai",
    address: contact.address,
    mapEmbedUrl: contact.mapEmbedUrl,
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
  };
}

/** One studio's complete details: map, address, hours, phone, email and directions. */
export default function StudioCard({
  lang,
  studio,
  contact,
  title,
}: {
  lang: Lang;
  studio: Studio;
  contact: typeof staticContact;
  title?: string;
}) {
  const t = ui[lang].studio;
  const linkClass = "transition-colors hover:text-ink";

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
      <iframe
        src={studio.mapEmbedUrl}
        title={t.mapTitle(studio.name)}
        className="h-72 w-full shrink-0 border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-1 flex-col gap-3 p-6 text-sm text-ink/70">
        <h3 className="font-display text-xl text-ink">{title ?? t.title(studio.name)}</h3>
        <p className="flex items-start gap-2.5">
          <MapPin size={16} className="mt-0.5 shrink-0 text-clayText" /> {studio.address}
        </p>
        <p className="flex items-center gap-2.5">
          <Clock size={16} className="shrink-0 text-clayText" />
          {contact.hours.days} · {contact.hours.open} – {contact.hours.close}
        </p>
        {contact.phones.map((phone) => (
          <p key={phone} className="flex items-center gap-2.5">
            <Phone size={16} className="shrink-0 text-clayText" />
            <a href={`tel:${phone.replace(/\s/g, "")}`} className={linkClass}>
              {phone}
            </a>
          </p>
        ))}
        {contact.emails.map((email) => (
          <p key={email} className="flex items-center gap-2.5">
            <Mail size={16} className="shrink-0 text-clayText" />
            <a href={`mailto:${email}`} className={`break-all ${linkClass}`}>
              {email}
            </a>
          </p>
        ))}
        <p className="flex items-center gap-2.5">
          <PhoneCall size={16} className="shrink-0 text-clayText" /> {contact.callAvailability}
        </p>
        <div className="mt-auto flex flex-wrap gap-3 pt-3">
          <a
            href={studio.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 font-medium text-ink transition-colors hover:border-ink/40"
          >
            <Navigation size={16} /> {t.directions}
          </a>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-medium text-ink transition hover:brightness-95"
          >
            <MessageCircle size={16} /> {ui[lang].common.whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
