"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { HINGLISH_PREFIX, htmlLang, localePath, ui, type Lang } from "@/lib/i18n";

const LANGUAGES: { lang: Lang; label: string; name: string }[] = [
  { lang: "en", label: "ENG", name: "English" },
  { lang: "hi", label: "HIN-ENG", name: "Hinglish" },
];

/** Links to the same page in the other language, keeping the scroll position. */
function LanguageSwitch({ lang, path }: { lang: Lang; path: string }) {
  return (
    <div
      role="group"
      aria-label={ui[lang].nav.language}
      className="flex items-center rounded-full border border-cream/25 bg-ink/40 p-1 text-xs font-medium"
    >
      {LANGUAGES.map((option) => {
        const isActive = option.lang === lang;
        return (
          <Link
            key={option.lang}
            href={localePath(path, option.lang)}
            hrefLang={htmlLang[option.lang]}
            scroll={false}
            aria-label={option.name}
            aria-current={isActive ? "true" : undefined}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 transition-colors ${
              isActive ? "bg-gold text-ink" : "text-cream/80 hover:text-cream"
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function Navbar({ lang }: { lang: Lang }) {
  const t = ui[lang].nav;
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Language-neutral path of the current page, e.g. "/hinglish/services" → "/services".
  const path = lang === "hi" ? pathname.slice(HINGLISH_PREFIX.length) || "/" : pathname;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t.home },
    { href: "/#about-us", label: t.about },
    { href: "/services", label: t.services },
    { href: "/portfolio", label: t.portfolio },
    { href: "/careers", label: t.careers },
    { href: "/#inquiry", label: t.contact },
  ];

  const renderLinks = (className: string) =>
    links.map((link) => (
      <Link
        key={link.href}
        href={localePath(link.href, lang)}
        onClick={() => setIsOpen(false)}
        aria-current={link.href === path ? "page" : undefined}
        className={`transition-colors hover:text-gold ${
          link.href === path ? "text-gold" : "text-cream/85"
        } ${className}`}
      >
        {link.label}
      </Link>
    ));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-cream transition-colors duration-300 ${
        isScrolled || isOpen ? "bg-ink/95 shadow-lg shadow-black/10 backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav
        aria-label={t.label}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6"
      >
        <Link href={localePath("/", lang)} className="flex min-w-0 items-center gap-2.5">
          <Image src="/logo-mark.png" alt="" width={40} height={40} className="h-9 w-9 shrink-0" />
          <span className="truncate font-display text-lg max-[400px]:sr-only">
            Decorcity<span className="italic text-gold"> Vision</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">{renderLinks("whitespace-nowrap text-sm")}</div>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch lang={lang} path={path} />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            className="flex h-10 w-10 items-center justify-center lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="flex flex-col border-t border-cream/10 px-4 pb-4 pt-2 lg:hidden">
          {renderLinks("py-3 text-base")}
        </div>
      )}
    </header>
  );
}
