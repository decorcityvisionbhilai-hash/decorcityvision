import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { localePath, ui, type Lang } from "@/lib/i18n";

export default function SubPageHeader({
  lang,
  eyebrow,
  title,
  description,
}: {
  lang: Lang;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="bg-ink text-cream pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <Link
          href={localePath("/", lang)}
          className="inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-cream"
        >
          <ArrowLeft size={16} /> {ui[lang].nav.home}
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold/80">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-xl text-sm text-cream/65 md:text-base">{description}</p>
        )}
      </div>
    </div>
  );
}
