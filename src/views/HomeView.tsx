import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { OfficePanel } from "@/components/OfficePanel";
import { SisterOffices } from "@/components/SisterOffices";
import {
  enabledNews,
  enabledPracticeAreas,
  localePath,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import {
  communities,
  homeCopy,
  pick,
  processSteps,
  tx,
  ui,
  whyItems,
} from "@/content/copy";
import { attorneyJsonLd, legalServiceJsonLd } from "@/lib/seo";

export function HomeView({ locale }: { locale: Locale }) {
  const areas = enabledPracticeAreas();
  const news = enabledNews().slice(0, 3);

  return (
    <>
      <JsonLd data={[legalServiceJsonLd(locale), attorneyJsonLd()]} />

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:px-6 lg:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber">
              {tx(locale, homeCopy.eyebrow)}
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy sm:text-5xl">
              {siteConfig.brand.tagline[locale]}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
              {tx(locale, homeCopy.intro)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/contact/")}
                className="rounded-sm bg-amber px-5 py-3 text-sm text-white hover:bg-amber-bright"
              >
                {tx(locale, ui.cta.contactPomona)}
              </Link>
              <Link
                href={localePath(locale, "/practice-areas/")}
                className="rounded-sm border border-navy px-5 py-3 text-sm text-navy"
              >
                {tx(locale, ui.cta.explore)}
              </Link>
            </div>
          </div>
          <aside className="rounded-sm border border-line bg-stone p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {siteConfig.brand.legalName}
            </p>
            <p className="mt-3 font-serif text-2xl text-navy">
              {siteConfig.attorney.name}
            </p>
            <p className="text-sm text-muted">{siteConfig.attorney.honorificZh}</p>
            <p className="mt-4 text-sm leading-6 text-slate">
              {pick(
                locale,
                `California State Bar No. ${siteConfig.attorney.barNumber}. Pomona office phone: To be added.`,
                `加州律师协会编号 ${siteConfig.attorney.barNumber}。Pomona 办公室电话：待添加。`,
                `Colegio de Abogados de California, n.º ${siteConfig.attorney.barNumber}. Teléfono de la oficina de Pomona: Por agregar.`,
              )}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate">
              {tx(locale, ui.footer.languages)}
            </p>
          </aside>
        </div>
      </section>

      <section className="border-b border-line bg-navy text-stone">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
          <Stat value="1 + 5" label={tx(locale, homeCopy.stats.offices)} />
          <Stat
            value={String(areas.length)}
            label={tx(locale, homeCopy.stats.practices)}
          />
          <Stat
            value="4"
            label={tx(locale, homeCopy.stats.courts)}
            detail={tx(locale, homeCopy.stats.courtsDetail)}
          />
          <Stat
            value="2 + 2"
            label={tx(locale, homeCopy.stats.languages)}
            detail={tx(locale, homeCopy.stats.languagesDetail)}
          />
        </div>
      </section>

      <Section
        title={tx(locale, homeCopy.helpTitle)}
        intro={`${tx(locale, homeCopy.helpIntro)} ${siteConfig.pendingNotes.practice[locale]}`}
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {areas.map((area) => (
            <article key={area.id} className="rounded-sm border border-line bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl text-navy">{area.title[locale]}</h3>
                <span className="shrink-0 rounded-sm bg-stone-2 px-2 py-1 text-[11px] text-slate">
                  {area.pomonaIntake
                    ? tx(locale, ui.common.pomonaIntake)
                    : tx(locale, ui.common.confirmIntake)}
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-muted">
                {area.bullets.map((bullet) => (
                  <li key={bullet.en}>· {bullet[locale]}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title={tx(locale, homeCopy.communitiesTitle)}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {communities.map((item) => (
            <article key={item.title.en} className="rounded-sm border border-line bg-white p-5">
              <h3 className="font-serif text-xl text-navy">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title={tx(locale, homeCopy.whyTitle)}>
        <div className="grid gap-4 md:grid-cols-2">
          {whyItems.map((item) => (
            <article key={item.title.en} className="rounded-sm border border-line bg-white p-5">
              <h3 className="font-serif text-xl text-navy">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title={tx(locale, homeCopy.processTitle)}>
        <div className="grid gap-4 md:grid-cols-4">
          {processSteps.map((step) => (
            <article key={step.n} className="rounded-sm border border-line bg-white p-5">
              <p className="text-sm tracking-[0.2em] text-amber">{step.n}</p>
              <h3 className="mt-2 font-serif text-xl text-navy">{step.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body[locale]}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title={tx(locale, homeCopy.newsTitle)}
        intro={`${tx(locale, homeCopy.newsNote)} ${siteConfig.pendingNotes.news[locale]}`}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {news.map((article) => (
            <article key={article.id} className="rounded-sm border border-line bg-white p-5">
              <p className="text-xs text-muted">{article.date}</p>
              <h3 className="mt-2 font-serif text-xl text-navy">{article.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{article.summary[locale]}</p>
              <a href={article.url} className="mt-4 inline-block text-sm text-amber underline">
                {tx(locale, ui.common.readMain)}
              </a>
            </article>
          ))}
        </div>
        <Link
          href={localePath(locale, "/news/")}
          className="mt-6 inline-block text-sm text-navy underline"
        >
          {tx(locale, ui.common.viewAllNews)}
        </Link>
      </Section>

      <Section title={tx(locale, homeCopy.officeTitle)}>
        <OfficePanel locale={locale} />
        <div className="mt-6">
          <SisterOffices locale={locale} />
        </div>
      </Section>
    </>
  );
}

function Stat({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail?: string;
}) {
  return (
    <div>
      <p className="font-serif text-3xl text-amber-bright">{value}</p>
      <p className="mt-1 text-sm">{label}</p>
      {detail && <p className="mt-1 text-xs text-stone/70">{detail}</p>}
    </div>
  );
}

function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <h2 className="font-serif text-3xl text-navy">{title}</h2>
      {intro && <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
