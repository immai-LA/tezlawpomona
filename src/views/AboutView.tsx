import { JsonLd } from "@/components/JsonLd";
import { siteConfig, type Locale } from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";
import { attorneyJsonLd } from "@/lib/seo";

const experience = [
  {
    title: { en: "Hotels and hospitality", zh: "酒店与接待业", es: "Hoteles y hospitalidad" },
    body: {
      en: "Hotel purchases, franchise and management agreements, and disputes. Background: hotel ownership and operations.",
      zh: "酒店买卖、特许与管理协议及纠纷。背景：酒店所有与运营。",
      es: "Compras de hoteles, acuerdos de franquicia y administración, y disputas. Antecedentes: propiedad y operación hotelera.",
    },
  },
  {
    title: { en: "Manufacturing and trade", zh: "制造与贸易", es: "Manufactura y comercio" },
    body: {
      en: "Supply and distribution contracts, tariffs, and trade-remedy duties. Background: galvanized wire business spanning China and the U.S.; USITC testimony in 2011 and 2012.",
      zh: "供应与分销合同、关税及贸易救济税。背景：跨越中美的镀锌线材业务；2011 与 2012 年在美国国际贸易委员会作证。",
      es: "Contratos de suministro y distribución, aranceles y derechos de remedio comercial. Antecedentes: negocio de alambre galvanizado entre China y EE. UU.; testimonio ante la USITC en 2011 y 2012.",
    },
  },
  {
    title: { en: "Development and construction", zh: "开发与建筑", es: "Desarrollo y construcción" },
    body: {
      en: "Acquisitions, permits, construction contracts, and title disputes. Background: hotel, senior care, and real estate projects.",
      zh: "收购、许可、工程合同与产权纠纷。背景：酒店、养老护理与房地产项目。",
      es: "Adquisiciones, permisos, contratos de construcción y disputas de títulos. Antecedentes: proyectos de hoteles, cuidado de adultos mayores y bienes raíces.",
    },
  },
  {
    title: { en: "Lending and finance", zh: "贷款与金融", es: "Préstamos y finanzas" },
    body: {
      en: "Loan documents, guaranties, and lender disputes. Background: founded a mortgage lender.",
      zh: "贷款文件、担保与贷款人纠纷。背景：创办房贷公司。",
      es: "Documentos de préstamo, garantías y disputas con prestamistas. Antecedentes: fundó una prestamista hipotecaria.",
    },
  },
  {
    title: { en: "EB-5 and investor projects", zh: "EB-5 与投资项目", es: "EB-5 y proyectos de inversionistas" },
    body: {
      en: "Investor petitions and project documents. Background: hotels financed in part through an EB-5 regional center.",
      zh: "投资人申请与项目文件。背景：部分通过 EB-5 区域中心融资的酒店。",
      es: "Peticiones de inversionistas y documentos de proyecto. Antecedentes: hoteles financiados en parte mediante un centro regional EB-5.",
    },
  },
  {
    title: { en: "Healthcare and senior care", zh: "医疗与养老护理", es: "Salud y cuidado de adultos mayores" },
    body: {
      en: "Facility development and related agreements. Background: Navy Reserve hospital corpsman; memory care project.",
      zh: "设施开发及相关协议。背景：海军预备役卫生兵；记忆护理项目。",
      es: "Desarrollo de instalaciones y acuerdos relacionados. Antecedentes: sanitario de la Reserva Naval; proyecto de cuidado de la memoria.",
    },
  },
];

export function AboutView({ locale }: { locale: Locale }) {
  const a = siteConfig.attorney;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <JsonLd data={attorneyJsonLd()} />
      <p className="text-xs uppercase tracking-[0.2em] text-amber">{a.honorificZh}</p>
      <h1 className="mt-3 font-serif text-4xl text-navy">{a.name}</h1>
      <p className="mt-2 text-muted">{a.title[locale]}</p>
      <div className="mt-8 max-w-3xl space-y-4 text-sm leading-7 text-slate">
        <p>
          {pick(
            locale,
            `JJ Zhang founded TEZ Law Firm in ${a.foundedYear}. An immigrant himself, he ran hotels and a galvanized wire business spanning China and the United States, served as a Navy Reserve hospital corpsman, and developed real estate before practicing law.`,
            `章律师于 ${a.foundedYear} 年创立章诚律师事务所。他本人是移民，执业前曾经营酒店、经营跨越中国与美国的镀锌线材业务、在海军预备役担任卫生兵，并开发房地产。`,
            `JJ Zhang fundó TEZ Law Firm en ${a.foundedYear}. Él mismo es inmigrante. Antes de ejercer, administró hoteles y un negocio de alambre galvanizado entre China y Estados Unidos, sirvió como sanitario de la Reserva Naval y desarrolló bienes raíces.`,
          )}
        </p>
        <p>
          {pick(
            locale,
            "In 2011 and 2012, as general manager of a galvanized wire business, he testified before the U.S. International Trade Commission in an antidumping and countervailing duty investigation. That background informs the firm’s work in hospitality, manufacturing and trade, real estate development and construction, lending, EB-5 projects, and senior care.",
            "2011 年与 2012 年，他以镀锌线材业务总经理身份，在反倾销与反补贴调查中向美国国际贸易委员会作证。这些经历有助于理解酒店、制造与贸易、房地产开发与建筑、贷款、EB-5 项目及养老护理相关事务。",
            "En 2011 y 2012, como gerente general de un negocio de alambre galvanizado, testificó ante la Comisión de Comercio Internacional de EE. UU. en una investigación antidumping y de derechos compensatorios. Esa experiencia informa el trabajo de la firma en hospitalidad, manufactura y comercio, desarrollo y construcción inmobiliaria, préstamos, proyectos EB-5 y cuidado de adultos mayores.",
          )}
        </p>
        <p>{tx(locale, ui.footer.languages)}</p>
        <p>
          {pick(
            locale,
            "Tez Law P.C. — JJ Zhang, Esq., active licensee of the State Bar of California, No. 326666. Pomona office: 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766.",
            "Tez Law P.C. — 章诚（JJ Zhang）律师，加州律师协会现任执业律师，编号 326666。Pomona 办公室：21 Rancho Camino Dr, Suite 225, Pomona, CA 91766。",
            "Tez Law P.C. — JJ Zhang, Esq., licenciado activo del Colegio de Abogados de California, n.º 326666. Oficina de Pomona: 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766.",
          )}
        </p>
      </div>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "Admissions, licenses, and education", "执业资格、执照与教育", "Admisiones, licencias y educación")}
      </h2>
      <div className="mt-4 overflow-x-auto rounded-sm border border-line bg-white">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <tbody>
            <Row
              label={pick(locale, "Bar", "律师资格", "Colegio de abogados")}
              value={pick(
                locale,
                `State Bar of California No. ${a.barNumber} (admitted ${a.barAdmittedYear})`,
                `加州律师协会编号 ${a.barNumber}（${a.barAdmittedYear} 年获准执业）`,
                `Colegio de Abogados de California, n.º ${a.barNumber} (admitido en ${a.barAdmittedYear})`,
              )}
            />
            <Row label={pick(locale, "Federal courts", "联邦法院", "Tribunales federales")} value={a.courts[locale]} />
            <Row
              label={pick(locale, "License", "执照", "Licencia")}
              value={pick(
                locale,
                `California DRE Real Estate Broker No. ${a.dreBrokerNumber}`,
                `加州房地产经纪执照编号 ${a.dreBrokerNumber}`,
                `Licencia de corredor de bienes raíces de California DRE n.º ${a.dreBrokerNumber}`,
              )}
            />
            <Row
              label={pick(locale, "Membership", "会员", "Membresía")}
              value={a.memberships.join(", ")}
            />
            <Row
              label={pick(locale, "Education", "教育", "Educación")}
              value={a.education.map((item) => item[locale]).join(" · ")}
            />
            <Row
              label={pick(locale, "Languages", "语言", "Idiomas")}
              value={pick(locale, "English and Mandarin", "英语和普通话", "Inglés y mandarín")}
            />
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "Industry experience behind the practice", "执业前的行业经历", "Experiencia profesional previa")}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
        {pick(
          locale,
          "The projects below are the managing attorney’s own ventures, not clients or case results.",
          "以下背景来自主管律师在执业之前及执业期间的本人事业，并非客户或案件结果。",
          "Los proyectos siguientes son emprendimientos propios del abogado a cargo, no clientes ni resultados de casos.",
        )}
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {experience.map((item) => (
          <article key={item.title.en} className="rounded-sm border border-line bg-white p-5">
            <h3 className="font-serif text-xl text-navy">{item.title[locale]}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr className="border-b border-line last:border-0">
      <th className="w-40 px-4 py-3 align-top font-medium text-navy">{label}</th>
      <td className="px-4 py-3 text-slate">{value}</td>
    </tr>
  );
}
