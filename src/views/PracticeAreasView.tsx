import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { localePath, type Locale } from "@/config/siteConfig";
import {
  practiceCategories,
  practiceDetailPath,
  practiceItemsInCategory,
} from "@/data/practiceAreas";
import { pick } from "@/content/copy";
import { legalServiceJsonLd } from "@/lib/seo";

export function PracticeAreasView({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 lg:px-6">
      <JsonLd data={legalServiceJsonLd(locale)} />
      <p className="text-xs uppercase tracking-[0.22em] text-amber">
        {pick(locale, "Pomona Office", "Pomona 办公室", "Oficina de Pomona")}
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy sm:text-5xl">
        {pick(locale, "Practice areas", "业务范围", "Áreas de práctica")}
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
        {pick(
          locale,
          "Choose the situation closest to yours. Each detail page covers who may qualify, how the process works, and what documents to prepare.",
          "请选择最接近您情况的事项。每个详情页说明谁可能符合条件、流程如何进行，以及需要准备哪些文件。",
          "Elija la situación más cercana a la suya. Cada página de detalle explica quién puede calificar, cómo funciona el proceso y qué documentos preparar.",
        )}
      </p>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label={pick(locale, "Practice categories", "业务类别", "Categorías de práctica")}>
        {practiceCategories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy hover:border-amber hover:text-amber"
          >
            {category.title[locale]}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {practiceCategories.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-28">
            <h2 className="font-serif text-3xl text-navy">{category.title[locale]}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{category.intro[locale]}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {practiceItemsInCategory(category.id).map((item) => (
                <article key={item.slug} className="flex h-full flex-col rounded-sm border border-line bg-white p-6">
                  <span className="w-fit rounded-sm bg-stone-2 px-2 py-1 text-[11px] tracking-wide text-slate">
                    {item.badge[locale]}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-navy">{item.title[locale]}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">{item.card[locale]}</p>
                  <Link
                    href={localePath(locale, practiceDetailPath(item.slug))}
                    className="mt-5 text-sm text-amber"
                  >
                    {pick(locale, "Read more →", "查看详情 →", "Leer más →")}
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
