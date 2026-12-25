"use client";

import { useState } from "react";
import { JsonLd } from "@/components/JsonLd";
import { type Locale } from "@/config/siteConfig";
import { faqGroups } from "@/content/faqs";
import { pick, tx, ui } from "@/content/copy";
import { faqJsonLd } from "@/lib/seo";

export function FaqView({ locale }: { locale: Locale }) {
  const [openId, setOpenId] = useState<string | null>(faqGroups[0]?.items[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 lg:px-6">
      <JsonLd data={faqJsonLd(locale)} />
      <h1 className="font-serif text-4xl text-navy">
        {pick(locale, "Frequently asked questions", "常见问题", "Preguntas frecuentes")}
      </h1>
      <p className="mt-4 text-sm leading-7 text-muted">
        {pick(
          locale,
          "These answers are general information, not legal advice. Reading this page does not create an attorney-client relationship. Items follow the firm’s public FAQ and are adapted to the Pomona office.",
          "以下回答仅供一般参考，不构成法律意见。阅读本页并不建立律师与客户关系。内容参考主站常见问题，并按 Pomona 办公室信息调整。",
          "Estas respuestas son información general, no asesoría legal. Leer esta página no crea una relación abogado-cliente. Los temas siguen las preguntas públicas de la firma y se adaptan a la oficina de Pomona.",
        )}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted">{tx(locale, ui.footer.languages)}</p>
      <p className="mt-2 text-sm leading-7 text-muted">{tx(locale, ui.footer.zara)}
      </p>
      <div className="mt-10 space-y-10">
        {faqGroups.map((group) => (
          <section key={group.id}>
            <h2 className="font-serif text-2xl text-navy">{group.title[locale]}</h2>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => {
                const open = openId === item.id;
                return (
                  <div key={item.id} className="rounded-sm border border-line bg-white">
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left"
                      aria-expanded={open}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      <span className="font-medium text-navy">{item.question[locale]}</span>
                      <span className="text-amber">{open ? "–" : "+"}</span>
                    </button>
                    {open && (
                      <p className="border-t border-line px-4 py-4 text-sm leading-7 text-muted">
                        {item.answer[locale]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
