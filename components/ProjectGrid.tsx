"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Maximize2, MessageCircle, Palmtree } from "lucide-react";
import { gallery as staticGallery, contact as staticContact, type GalleryItem } from "@/lib/data";
import Lightbox from "./Lightbox";
import { ui, type Lang } from "@/lib/i18n";

const KERALA = "__kerala";

export default function ProjectGrid({
  lang,
  items,
  whatsapp,
}: {
  lang: Lang;
  /** From Sanity's `galleryImage` documents — falls back to the static gallery when empty/unset. */
  items?: GalleryItem[] | null;
  whatsapp?: string;
}) {
  const t = ui[lang].gallery;
  const resolvedGallery = items && items.length > 0 ? items : staticGallery;
  // null = no filter ("All"); KERALA = photos from the Kerala studio
  const hasKerala = resolvedGallery.some((g) => g.location);
  const categories: (string | null)[] = [
    null,
    ...(hasKerala ? [KERALA] : []),
    ...Array.from(new Set(resolvedGallery.map((g) => g.category))),
  ];

  const [active, setActive] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered =
    active === null
      ? resolvedGallery
      : active === KERALA
        ? resolvedGallery.filter((g) => g.location)
        : resolvedGallery.filter((g) => g.category === active);

  const select = (c: string | null) => {
    setActive(c);
    setOpenIndex(null);
  };

  return (
    <section id="gallery" className="pt-16 md:pt-24 pb-12 md:pb-16 bg-cream">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center mb-10">
          <p className="text-clayText text-xs tracking-[0.3em] uppercase mb-3">{t.eyebrow}</p>
          <h2 className="font-display text-3xl md:text-5xl">
            {t.lead} <span className="italic text-clayText">{t.accent}</span>
          </h2>
        </div>

        {/* big, tappable category pills — icons over text where possible */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c ?? ""}
              onClick={() => select(c)}
              aria-pressed={active === c}
              className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm md:text-base font-medium border-2 transition-colors ${
                active === c
                  ? c === KERALA
                    ? "bg-moss text-cream border-moss"
                    : "bg-ink text-cream border-ink"
                  : c === KERALA
                    ? "border-moss/40 text-moss hover:border-moss bg-white"
                    : "border-ink/15 text-ink/70 hover:border-ink/40 bg-white"
              }`}
            >
              {c === KERALA ? (
                <>
                  <Palmtree size={15} aria-hidden="true" /> {t.kerala}
                </>
              ) : (
                c ?? t.all
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {filtered.map((item, i) => (
            <motion.button
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 6) * 0.05 }}
              onClick={() => setOpenIndex(i)}
              className="group relative aspect-square rounded-2xl overflow-hidden text-left"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-active:scale-95 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <Maximize2
                  size={22}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              {item.location && (
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-moss/90 px-2.5 py-1 text-[11px] font-semibold text-cream md:text-xs">
                  <Palmtree size={12} aria-hidden="true" /> Kerala
                </span>
              )}
              <span className="absolute bottom-2 left-2 right-2 text-white text-xs md:text-sm bg-black/50 rounded-lg px-2 py-1 backdrop-blur-sm">
                {item.title}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="text-center text-ink/70 text-sm mt-8">{t.hint}</p>

        <div className="mt-8 flex justify-center">
          <a
            href={whatsapp ?? staticContact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-ink transition hover:brightness-95"
          >
            <MessageCircle size={17} /> {t.cta}
          </a>
        </div>
      </div>

      <Lightbox
        lang={lang}
        items={filtered}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onPrev={() =>
          setOpenIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
        }
        onNext={() =>
          setOpenIndex((i) => (i === null ? null : (i + 1) % filtered.length))
        }
      />
    </section>
  );
}
