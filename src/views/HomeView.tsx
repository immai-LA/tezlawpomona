import Link from "next/link";
import { ContactGrid } from "@/components/ContactGrid";
import { JsonLd } from "@/components/JsonLd";
import { localePath, siteConfig, type Locale } from "@/config/siteConfig";
import {
  practiceCategories,
  practiceDetailPath,
  practiceItemsInCategory,
} from "@/data/practiceAreas";
import { pick, tx, ui } from "@/content/copy";
import { attorneyJsonLd, legalServiceJsonLd } from "@/lib/seo";

const steps = [
  {
    n: "01",
    title: { en: "Initial consultation", zh: "初次咨询", es: "Consulta inicial" },
    body: {
      en: "Tell the office what happened. Meetings are by appointment.",
      zh: "向办公室说明情况。会谈须提前预约。",
      es: "Cuéntele a la oficina lo ocurrido. Las reuniones son con cita previa.",
    },
  },
  {
    n: "02",
    title: { en: "Honest evaluation", zh: "如实评估", es: "Evaluación honesta" },
    body: {
      en: "The office reviews the facts, deadlines, and whether it can take the matter.",
      zh: "办公室审阅事实、期限，以及是否可以受理该事项。",
      es: "La oficina revisa los hechos, los plazos y si puede aceptar el asunto.",
    },
  },
  {
    n: "03",
    title: { en: "Strategic plan", zh: "策略安排", es: "Plan estratégico" },
    body: {
      en: "If the office can help, the next filings, evidence, and timing are set out in writing.",
      zh: "如办公室可以协助，下一步申请、证据与时间安排会以书面说明。",
      es: "Si la oficina puede ayudar, las siguientes presentaciones, pruebas y plazos se explican por escrito.",
    },
  },
  {
    n: "04",
    title: { en: "Representation", zh: "代理办理", es: "Representación" },
    body: {
      en: "The office prepares filings, attends hearings when retained, and updates you in your language.",
      zh: "办公室准备申请材料，在受托后出席听证，并以您的语言向您更新进展。",
      es: "La oficina prepara presentaciones, asiste a audiencias cuando es contratada y le informa en su idioma.",
    },
  },
];

export function HomeView({ locale }: { locale: Locale }) {
  const a = siteConfig.attorney;

  return (
    <>
      <JsonLd data={[legalServiceJsonLd(locale), attorneyJsonLd()]} />

      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 lg:px-6 lg:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-amber">
            {pick(locale, "Pomona Office", "Pomona 办公室", "Oficina de Pomona")}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-navy sm:text-6xl">
            {pick(
              locale,
              "Immigration counsel and car accident injury claims, from the Pomona office.",
              "由 Pomona 办公室办理移民事务与车祸人身伤害索赔。",
              "Asesoría de inmigración y reclamos por lesiones en accidentes de auto, desde la oficina de Pomona.",
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
            {pick(
              locale,
              "TEZ Law Firm — Pomona Office helps individuals and families with deportation defense, family immigration, humanitarian relief, federal litigation, and car accident injuries. Consultations are by appointment.",
              "章诚律师事务所 Pomona 办公室协助个人与家庭办理驱逐辩护、亲属移民、人道保护、联邦诉讼与车祸人身伤害。咨询须提前预约。",
              "TEZ Law Firm — Oficina de Pomona ayuda a personas y familias con defensa contra la deportación, inmigración familiar, alivio humanitario, litigios federales y lesiones por accidente de auto. Las consultas son con cita previa.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localePath(locale, "/contact/")}
              className="rounded-sm bg-amber px-5 py-3 text-sm text-white hover:bg-amber-bright"
            >
              {tx(locale, ui.cta.book)}
            </Link>
            <Link
              href={localePath(locale, "/practice-areas/")}
              className="rounded-sm border border-navy px-5 py-3 text-sm text-navy"
            >
              {tx(locale, ui.cta.explore)}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-6">
        <h2 className="font-serif text-3xl text-navy sm:text-4xl">
          {pick(locale, "Areas of practice", "业务范围", "Áreas de práctica")}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
          {pick(
            locale,
            "Twenty-four matters the Pomona office can take, grouped so you can open the page closest to your situation.",
            "Pomona 办公室可以受理的二十四项事务，按类别排列，便于打开最接近您情况的页面。",
            "Veinticuatro asuntos que la oficina de Pomona puede atender, agrupados para que abra la página más cercana a su situación.",
          )}
        </p>
        <div className="mt-12 space-y-14">
          {practiceCategories.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="font-serif text-2xl text-navy">{category.title[locale]}</h3>
                <Link
                  href={`${localePath(locale, "/practice-areas/")}#${category.id}`}
                  className="text-sm text-amber"
                >
                  {pick(locale, "View category →", "查看类别 →", "Ver categoría →")}
                </Link>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{category.intro[locale]}</p>
              <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {practiceItemsInCategory(category.id).map((item) => (
                  <article key={item.slug} className="flex h-full flex-col rounded-sm border border-line bg-white p-6">
                    <span className="w-fit rounded-sm bg-stone-2 px-2 py-1 text-[11px] tracking-wide text-slate">
                      {item.badge[locale]}
                    </span>
                    <h4 className="mt-4 font-serif text-xl text-navy">{item.title[locale]}</h4>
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
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-amber">
              {pick(locale, "Attorney", "律师", "Abogado")}
            </p>
            <h2 className="mt-4 font-serif text-4xl text-navy">{a.name}</h2>
            <p className="mt-2 text-muted">
              {pick(locale, "章律师 · Managing Attorney", "章律师 · 主管律师", "章律师 · Abogado Director")}
            </p>
          </div>
          <div className="space-y-4 text-sm leading-7 text-slate">
            <p>
              {pick(
                locale,
                `JJ Zhang founded TEZ Law Firm in ${a.foundedYear}. He earned a B.A. from UC Irvine and a J.D. from Western State College of Law in 2017. He is an active member of the California State Bar, #${a.barNumber}, admitted July 23, 2019.`,
                `章律师于 ${a.foundedYear} 年创立章诚律师事务所。他获得加州大学尔湾分校学士学位，并于 2017 年获得 Western State College of Law 法学博士学位。他是加州律师协会现任执业律师，编号 ${a.barNumber}，于 2019 年 7 月 23 日获准执业。`,
                `JJ Zhang fundó TEZ Law Firm en ${a.foundedYear}. Obtuvo un B.A. de UC Irvine y un J.D. de Western State College of Law en 2017. Es miembro activo del Colegio de Abogados de California, n.º ${a.barNumber}, admitido el 23 de julio de 2019.`,
              )}
            </p>
            <p>{a.courts[locale]}</p>
            <p>
              {pick(
                locale,
                "Member, American Immigration Lawyers Association (AILA). Languages: English and Mandarin.",
                "美国移民律师协会（AILA）会员。语言：英语和普通话。",
                "Miembro de la American Immigration Lawyers Association (AILA). Idiomas: inglés y mandarín.",
              )}
            </p>
            <p>{tx(locale, ui.footer.languages)}</p>
            <Link href={localePath(locale, "/attorney/")} className="inline-block text-amber">
              {pick(locale, "Attorney profile →", "律师介绍 →", "Perfil del abogado →")}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-6">
        <h2 className="font-serif text-3xl text-navy sm:text-4xl">
          {pick(locale, "From uncertainty to a clear plan", "从不确定到清晰安排", "De la incertidumbre a un plan claro")}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <article key={step.n} className="rounded-sm border border-line bg-white p-6">
              <p className="text-sm tracking-[0.2em] text-amber">{step.n}</p>
              <h3 className="mt-3 font-serif text-xl text-navy">{step.title[locale]}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{step.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:px-6">
          <h2 className="font-serif text-3xl text-navy sm:text-4xl">
            {pick(
              locale,
              "Tell us where you are. We’ll map the way forward.",
              "告诉我们您目前的情况。我们一起梳理下一步。",
              "Díganos dónde está. Trazaremos el camino a seguir.",
            )}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            {pick(
              locale,
              "Phone is still to be added. Email, WeChat, Telegram, or Messenger can start the conversation. Visits are by appointment.",
              "电话仍待添加。可通过邮件、微信、Telegram 或 Messenger 开始联系。来访请提前预约。",
              "El teléfono aún está por agregar. El correo, WeChat, Telegram o Messenger pueden iniciar la conversación. Las visitas son con cita previa.",
            )}
          </p>
          <div className="mt-8">
            <ContactGrid locale={locale} />
          </div>
          <Link
            href={localePath(locale, "/contact/")}
            className="mt-8 inline-flex rounded-sm bg-amber px-5 py-3 text-sm text-white"
          >
            {tx(locale, ui.cta.book)}
          </Link>
        </div>
      </section>
    </>
  );
}
