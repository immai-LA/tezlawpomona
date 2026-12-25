import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  localePath,
  phoneLabel,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import {
  practiceCategoryById,
  practiceDetailPath,
  practiceItemBySlug,
  practiceItemsInCategory,
  type PracticeItem,
} from "@/data/practiceAreas";
import { pick, tx, ui } from "@/content/copy";

export function PracticeDetailView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const item = practiceItemBySlug(slug);
  if (!item) return null;
  const category = practiceCategoryById(item.categoryId);
  const siblings = relatedItems(item);

  return (
    <article className="mx-auto max-w-4xl px-4 py-16 lg:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.title[locale],
          description: item.intro[locale],
          provider: {
            "@type": "LegalService",
            name: siteConfig.brand.googleBusinessName,
          },
        }}
      />
      <p className="text-sm text-muted">
        <Link href={localePath(locale, "/")} className="hover:text-amber">
          {pick(locale, "Home", "首页", "Inicio")}
        </Link>
        {" / "}
        <Link href={localePath(locale, "/practice-areas/")} className="hover:text-amber">
          {pick(locale, "Practice Areas", "业务范围", "Áreas de práctica")}
        </Link>
        {" / "}
        <span>{item.title[locale]}</span>
      </p>
      <p className="mt-6 text-xs uppercase tracking-[0.2em] text-amber">
        {category?.title[locale]}
      </p>
      <div className="mt-3">
        <span className="rounded-sm bg-stone-2 px-2 py-1 text-[11px] tracking-wide text-slate">
          {item.badge[locale]}
        </span>
      </div>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-navy sm:text-5xl">
        {item.title[locale]}
      </h1>
      <p className="mt-5 text-base leading-8 text-muted">{item.intro[locale]}</p>

      <Section title={pick(locale, "Who may qualify", "谁可能符合条件", "Quién puede calificar")}>
        <ul className="space-y-2 text-sm leading-7 text-slate">
          {item.qualify.map((point) => (
            <li key={point.en}>· {point[locale]}</li>
          ))}
        </ul>
      </Section>

      <Section title={pick(locale, "How the process works", "流程如何进行", "Cómo funciona el proceso")}>
        <ol className="space-y-3 text-sm leading-7 text-slate">
          {item.process.map((step, index) => (
            <li key={step.en}>
              <span className="mr-2 text-amber">{String(index + 1).padStart(2, "0")}</span>
              {step[locale]}
            </li>
          ))}
        </ol>
      </Section>

      <Section title={pick(locale, "What to bring or prepare", "需要携带或准备的材料", "Qué llevar o preparar")}>
        <ul className="space-y-2 text-sm leading-7 text-slate">
          {item.documents.map((doc) => (
            <li key={doc.en}>· {doc[locale]}</li>
          ))}
        </ul>
      </Section>

      <Section title={pick(locale, "Related practice areas", "相关业务", "Áreas de práctica relacionadas")}>
        <ul className="space-y-2 text-sm">
          {siblings.length > 0 ? (
            siblings.map((related) => (
              <li key={related.slug}>
                <Link
                  href={localePath(locale, practiceDetailPath(related.slug))}
                  className="text-navy underline hover:text-amber"
                >
                  {related.title[locale]}
                </Link>
              </li>
            ))
          ) : (
            <li>
              <Link
                href={`${localePath(locale, "/practice-areas/")}#${item.categoryId}`}
                className="text-navy underline hover:text-amber"
              >
                {category?.title[locale]}
              </Link>
            </li>
          )}
        </ul>
      </Section>

      <section className="mt-12 rounded-sm border border-line bg-white p-6">
        <h2 className="font-serif text-2xl text-navy">
          {pick(locale, "Pomona Office consultation", "Pomona 办公室咨询", "Consulta en la oficina de Pomona")}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          {siteConfig.pomonaOffice.ctaAddress}
        </p>
        <p className="mt-2 text-sm leading-7 text-slate">
          {pick(locale, "Mon–Fri, 9:00 AM–5:00 PM", "周一至周五 9:00–17:00", "Lunes a viernes, 9:00 a. m. – 5:00 p. m.")}
        </p>
        <p className="mt-2 text-sm leading-7 text-slate">
          {pick(locale, "Phone", "电话", "Teléfono")}: {phoneLabel(locale)}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={localePath(locale, "/contact/")}
            className="rounded-sm bg-amber px-4 py-2 text-sm text-white hover:bg-amber-bright"
          >
            {pick(locale, "Request consultation", "预约咨询", "Solicitar consulta")}
          </Link>
          <a
            href={siteConfig.pomonaOffice.mapsUrl}
            className="rounded-sm border border-navy px-4 py-2 text-sm text-navy"
            rel="noreferrer"
          >
            {tx(locale, ui.common.openMaps)}
          </a>
        </div>
      </section>

      <p className="mt-8 text-xs leading-6 text-muted">
        {pick(
          locale,
          "General information only, not legal advice. Every case is unique, and past results do not guarantee a similar outcome.",
          "仅供一般参考，不构成法律意见。每个案件都不同，过往结果不保证类似结果。",
          "Solo información general, no asesoría legal. Cada caso es único, y los resultados anteriores no garantizan un resultado similar.",
        )}
      </p>
    </article>
  );
}

function relatedItems(item: PracticeItem) {
  const inCategory = new Set(
    practiceItemsInCategory(item.categoryId).map((entry) => entry.slug),
  );
  const preferred = item.related
    .map((slug) => practiceItemBySlug(slug))
    .filter((related): related is PracticeItem => related !== undefined && inCategory.has(related.slug));
  if (preferred.length >= 2) return preferred.slice(0, 3);
  return practiceItemsInCategory(item.categoryId)
    .filter((other) => other.slug !== item.slug)
    .slice(0, 3);
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl text-navy">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
