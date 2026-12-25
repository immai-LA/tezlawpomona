import { JsonLd } from "@/components/JsonLd";
import {
  enabledPracticeAreas,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";
import { legalServiceJsonLd } from "@/lib/seo";

export function PracticeAreasView({ locale }: { locale: Locale }) {
  const areas = enabledPracticeAreas();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <JsonLd data={legalServiceJsonLd(locale)} />
      <p className="text-xs uppercase tracking-[0.2em] text-amber">
        {pick(locale, "Pomona Office", "Pomona 办公室", "Oficina de Pomona")}
      </p>
      <h1 className="mt-3 font-serif text-4xl text-navy">
        {pick(locale, "Practice areas", "业务范围", "Áreas de práctica")}
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
        {pick(
          locale,
          "This page lists the practice groups offered through this site. The Pomona office takes only matters it can handle.",
          "本页列出本站提供的业务组。Pomona 办公室只受理本办公室可以处理的案件。",
          "Esta página muestra los grupos de práctica de este sitio. La oficina de Pomona solo acepta los asuntos que puede atender.",
        )}{" "}
        {siteConfig.pendingNotes.practice[locale]}
      </p>
      <div className="mt-10 space-y-6">
        {areas.map((area) => (
          <article
            key={area.id}
            id={area.slug}
            className="scroll-mt-28 rounded-sm border border-line bg-white p-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-serif text-2xl text-navy">{area.title[locale]}</h2>
              <span className="rounded-sm bg-stone-2 px-2 py-1 text-xs text-slate">
                {area.pomonaIntake
                  ? tx(locale, ui.common.pomonaIntake)
                  : tx(locale, ui.common.confirmIntake)}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-muted">{area.summary[locale]}</p>
            <ul className="mt-4 space-y-1 text-sm text-slate">
              {area.bullets.map((bullet) => (
                <li key={bullet.en}>· {bullet[locale]}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
