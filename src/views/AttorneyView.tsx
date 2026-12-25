import { JsonLd } from "@/components/JsonLd";
import { siteConfig, type Locale } from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";
import { attorneyJsonLd } from "@/lib/seo";

export function AttorneyView({ locale }: { locale: Locale }) {
  const a = siteConfig.attorney;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 lg:px-6">
      <JsonLd data={attorneyJsonLd()} />
      <p className="text-xs uppercase tracking-[0.22em] text-amber">
        {pick(locale, "Attorney", "律师", "Abogado")}
      </p>
      <h1 className="mt-4 font-serif text-4xl text-navy sm:text-5xl">{a.name}</h1>
      <p className="mt-2 text-muted">
        {pick(locale, "章律师 · Managing Attorney", "章律师 · 主管律师", "章律师 · Abogado Director")}
      </p>
      <div className="mt-8 space-y-4 text-base leading-8 text-slate">
        <p>
          {pick(
            locale,
            `JJ Zhang, Esq. is the managing attorney of TEZ Law Firm and founded the firm in ${a.foundedYear}. He represents clients from the Pomona office in immigration matters and car accident injury claims this office can take.`,
            `章律师（JJ Zhang, Esq.）是章诚律师事务所主管律师，并于 ${a.foundedYear} 年创立本所。他在 Pomona 办公室办理本办公室可以受理的移民事务与车祸人身伤害索赔。`,
            `JJ Zhang, Esq. es el abogado director de TEZ Law Firm y fundó la firma en ${a.foundedYear}. Representa a clientes desde la oficina de Pomona en asuntos de inmigración y reclamos por lesiones en accidentes de auto que esta oficina puede atender.`,
          )}
        </p>
        <p>{tx(locale, ui.footer.languages)}</p>
      </div>

      <dl className="mt-10 divide-y divide-line rounded-sm border border-line bg-white">
        <Row
          label={pick(locale, "Bar license", "律师执照", "Licencia")}
          value={pick(
            locale,
            `California State Bar #${a.barNumber}, Active. Admitted July 23, 2019.`,
            `加州律师协会编号 ${a.barNumber}，现任执业。2019 年 7 月 23 日获准执业。`,
            `Colegio de Abogados de California n.º ${a.barNumber}, activo. Admitido el 23 de julio de 2019.`,
          )}
        />
        <Row
          label={pick(locale, "Education", "教育", "Educación")}
          value={pick(
            locale,
            "B.A., UC Irvine; J.D., Western State College of Law (2017).",
            "加州大学尔湾分校学士；Western State College of Law 法学博士（2017）。",
            "B.A., UC Irvine; J.D., Western State College of Law (2017).",
          )}
        />
        <Row label={pick(locale, "Federal courts", "联邦法院", "Tribunales federales")} value={a.courts[locale]} />
        <Row
          label={pick(locale, "Membership", "会员", "Membresía")}
          value="American Immigration Lawyers Association (AILA)"
        />
        <Row
          label={pick(locale, "Languages", "语言", "Idiomas")}
          value={pick(locale, "English and Mandarin", "英语和普通话", "Inglés y mandarín")}
        />
      </dl>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 px-5 py-4 sm:grid-cols-[10rem_1fr]">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm leading-7 text-navy">{value}</dd>
    </div>
  );
}
