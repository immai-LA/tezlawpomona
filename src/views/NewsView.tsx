"use client";

import { useMemo, useState } from "react";
import { enabledNews, siteConfig, type Locale } from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";

const filters = [
  { id: "all", en: "All", zh: "全部", es: "Todas" },
  { id: "immigration", en: "Immigration", zh: "移民", es: "Inmigración" },
  { id: "policy", en: "Policy", zh: "政策", es: "Política" },
  { id: "courts", en: "Courts", zh: "法院", es: "Tribunales" },
  { id: "eb5", en: "EB-5", zh: "EB-5", es: "EB-5" },
] as const;

export function NewsView({ locale }: { locale: Locale }) {
  const articles = enabledNews();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = useMemo(
    () =>
      filter === "all"
        ? articles
        : articles.filter((article) => article.category === filter),
    [articles, filter],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <h1 className="font-serif text-4xl text-navy">
        {pick(locale, "News and policy broadcast", "新闻与政策播报", "Noticias y boletín de políticas")}
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
        {pick(
          locale,
          "Summaries link to the canonical TEZ Law Firm main-site articles.",
          "摘要链接至章诚律师事务所主站原文。",
          "Los resúmenes enlazan a los artículos canónicos del sitio principal de TEZ Law Firm.",
        )}{" "}
        {siteConfig.pendingNotes.news[locale]}{" "}
        {tx(locale, ui.common.generalInfo)}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-sm border px-3 py-2 text-sm ${
              filter === item.id
                ? "border-amber bg-amber text-white"
                : "border-line bg-white text-navy"
            }`}
          >
            {item[locale]}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {visible.map((article) => (
          <article key={article.id} className="rounded-sm border border-line bg-white p-5">
            <p className="text-xs text-muted">
              {article.date} · {article.category}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-navy">{article.title[locale]}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{article.summary[locale]}</p>
            <a href={article.url} className="mt-4 inline-block text-sm text-amber underline">
              {tx(locale, ui.common.readMain)}
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
