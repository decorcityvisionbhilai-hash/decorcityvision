"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import {
  contact as staticContact,
  servicesV2 as staticServices,
  serviceCatalog as staticCatalog,
  budgetConfig as staticBudget,
  formatBudget,
} from "@/lib/data";
import StudioCard, { bhilaiStudio } from "./StudioCard";
import { keralaStudio } from "@/lib/cities";
import { ui, type Lang } from "@/lib/i18n";

type Service = { title: string; titleHi: string };
type ServiceCategory = { category: string; items: readonly string[] };
type Budget = { min: number; max: number; step: number; default: number };

export default function InquiryV2({
  lang,
  contact,
  services,
  catalog,
  budget,
}: {
  lang: Lang;
  contact?: Partial<typeof staticContact> | null;
  /** From Sanity's `service` documents — falls back to the static list when empty/unset. */
  services?: Service[] | null;
  /** From Sanity's `serviceCategory` documents — falls back to the static catalog when empty/unset. */
  catalog?: ServiceCategory[] | null;
  budget?: Budget | null;
}) {
  const t = ui[lang].inquiry;
  const resolvedContact = { ...staticContact, ...contact };
  const resolvedServices = services && services.length > 0 ? services : staticServices;
  const resolvedCatalog = catalog && catalog.length > 0 ? catalog : staticCatalog;
  const resolvedBudget = budget ?? staticBudget;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(resolvedServices[0].title);
  const [budgetValue, setBudgetValue] = useState(resolvedBudget.default);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = t.whatsappText({
      name,
      service,
      budget: formatBudget(budgetValue),
      message,
      phone,
    });

    const whatsappNumber = resolvedContact.phones[0].replace(/\D/g, "");
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="inquiry" className="py-16 md:py-24 bg-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p className="text-clayText text-xs tracking-[0.3em] uppercase mb-3">{t.eyebrow}</p>
          <h2 className="font-display text-3xl md:text-5xl">
            {t.lead} <span className="italic text-clayText">{t.accent}</span>
          </h2>
          <p className="text-ink/70 mt-4">{t.body}</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl bg-white p-6 shadow-sm md:p-8"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="inquiry-name" className="block text-sm font-medium text-ink/70 mb-2">{t.name}</label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:outline-none focus:border-clay bg-cream/40"
                />
              </div>
              <div>
                <label htmlFor="inquiry-phone" className="block text-sm font-medium text-ink/70 mb-2">{t.phone}</label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:outline-none focus:border-clay bg-cream/40"
                />
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-service" className="block text-sm font-medium text-ink/70 mb-2">{t.service}</label>
              <select
                id="inquiry-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:outline-none focus:border-clay bg-cream/40"
              >
                <optgroup label={t.generalServices}>
                  {resolvedServices.map((s) => (
                    <option key={s.title} value={s.title}>
                      {lang === "hi" && s.titleHi ? `${s.title} / ${s.titleHi}` : s.title}
                    </option>
                  ))}
                </optgroup>
                {resolvedCatalog.map((cat) => (
                  <optgroup key={cat.category} label={cat.category}>
                    {cat.items.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-ink/70">{t.budget}</label>
                <span className="font-display text-clayText text-lg">
                  {formatBudget(budgetValue)}
                </span>
              </div>
              <input
                type="range"
                min={resolvedBudget.min}
                max={resolvedBudget.max}
                step={resolvedBudget.step}
                value={budgetValue}
                onChange={(e) => setBudgetValue(Number(e.target.value))}
                aria-label={t.budgetAria}
                className="w-full h-2 rounded-full accent-clay cursor-pointer"
              />
              <div className="flex justify-between text-ink/70 text-xs mt-1">
                <span>{formatBudget(resolvedBudget.min)}</span>
                <span>{formatBudget(resolvedBudget.max)}</span>
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-message" className="block text-sm font-medium text-ink/70 mb-2">{t.message}</label>
              <textarea
                id="inquiry-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.messagePlaceholder}
                rows={3}
                className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:outline-none focus:border-clay bg-cream/40 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:brightness-95 text-ink font-medium px-6 py-4 rounded-full transition"
              >
                <MessageCircle size={18} /> {t.submit}
              </button>
              <a
                href={`tel:${resolvedContact.phones[0].replace(/\s/g, "")}`}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-ink/20 hover:border-ink/40 font-medium px-6 py-4 rounded-full transition-colors"
              >
                <Phone size={18} /> {t.call}
              </a>
            </div>
          </motion.form>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {[bhilaiStudio(resolvedContact), keralaStudio].map((studio) => (
            <StudioCard key={studio.name} lang={lang} studio={studio} contact={resolvedContact} />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-ink/70">{t.areas}</p>
      </div>
    </section>
  );
}
