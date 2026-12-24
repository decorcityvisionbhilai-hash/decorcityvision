"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Palmtree, MessageCircle } from "lucide-react";
import { contact as staticContact } from "@/lib/data";
import { cityPath } from "@/lib/cities";
import { keralaGallery, keralaHighlights } from "@/lib/keralaWork";
import { localePath, ui, type Lang } from "@/lib/i18n";

export default function KeralaBanner({ lang, whatsapp }: { lang: Lang; whatsapp?: string }) {
  const t = ui[lang].kerala;
  return (
    <section className="relative overflow-hidden bg-moss py-14 md:py-20">
      <div className="absolute inset-0">
        <Image
          src={keralaHighlights[0]}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-moss/85" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-4 px-5 text-center text-cream"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.1em]">
          <Palmtree size={14} /> {ui[lang].common.nowOpen}
        </span>
        <h2 className="font-display text-2xl md:text-4xl leading-tight">
          {t.lead} <span className="italic text-gold">{t.accent}</span>
        </h2>
        <p className="max-w-lg text-sm text-cream/80 md:text-base">{t.body}</p>
        <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={whatsapp ?? staticContact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-ink transition hover:brightness-95"
          >
            <MessageCircle size={17} /> {t.cta}
          </a>
          <Link
            href={localePath(cityPath("trivandrum"), lang)}
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3.5 text-sm font-medium transition-colors hover:border-cream"
          >
            {t.more} <ArrowRight size={15} />
          </Link>
        </div>
      </motion.div>

      {/* recent Kerala work */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl px-5">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {t.workEyebrow}
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {keralaGallery(lang).slice(0, 4).map(({ image: src, title }, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={localePath("/portfolio", lang) + "#gallery"}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-cream/20"
              >
                <Image
                  src={src}
                  alt={title}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <Link
            href={localePath("/portfolio", lang) + "#gallery"}
            className="inline-flex items-center gap-2 text-sm font-medium text-cream underline-offset-4 hover:underline"
          >
            {t.workAll} <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
