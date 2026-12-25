/**
 * TEZ Law Firm — Pomona Office
 * 章诚律师事务所 Pomona 办公室
 *
 * Edit THIS FILE to update contact details, social accounts, news,
 * languages, consultation fee, sister offices, and practice areas.
 * Navigation, homepage grids, subpages, footer, JSON-LD, sitemap, and
 * llms.txt all read from here.
 *
 * After changing this file, run `npm run generate:seo` so public/llms.txt
 * and public/sitemap.xml stay in sync. `npm run build` also regenerates them.
 */

import { practiceCategories } from "@/data/practiceAreas";

export type Locale = "en" | "zh" | "es";

export type Localized = {
  en: string;
  zh: string;
  es: string;
};

export type PracticeArea = {
  id: string;
  /** Set false to hide this group from nav, homepage, practice pages, footer, JSON-LD, and llms.txt. */
  enabled: boolean;
  /**
   * Pomona Office intake badge. Flip to false if this office is not taking
   * that matter type. The user said Pomona handles only the cases this
   * office can take — confirm each flag before public launch.
   */
  pomonaIntake: boolean;
  slug: string;
  title: Localized;
  summary: Localized;
  bullets: Localized[];
};

export type NewsArticle = {
  id: string;
  enabled: boolean;
  date: string;
  category: "immigration" | "policy" | "courts" | "eb5";
  title: Localized;
  summary: Localized;
  /** Canonical article on the main TEZ Law Firm site. */
  url: string;
};

export type SocialLink = {
  id: string;
  label: string;
  /** Leave empty to hide a broken or unconfirmed handle. */
  url: string;
  enabled: boolean;
  note?: string;
};

export type SisterOffice = {
  id: string;
  name: Localized;
  address: string;
  note?: Localized;
};

export type OnlineService = {
  id: string;
  name: Localized;
  fee: Localized;
  note?: Localized;
  href?: string;
};

export type OnlineCategory = {
  id: string;
  enabled: boolean;
  title: Localized;
  intro: Localized;
  feeNote: Localized;
  services: OnlineService[];
};

export type FaqItem = {
  id: string;
  question: Localized;
  answer: Localized;
};

export type FaqGroup = {
  id: string;
  title: Localized;
  items: FaqItem[];
};

const enZh = (en: string, zh: string, es: string): Localized => ({ en, zh, es });

export const siteConfig = {
  brand: {
    name: "TEZ Law Firm",
    nameZh: "章诚律师事务所",
    legalName: "Tez Law P.C.",
    officeLabel: enZh("Pomona Office", "Pomona 办公室", "Oficina de Pomona"),
    googleBusinessName: "章诚律师事务所 Pomona Office",
    tagline: enZh(
      "Protect your rights, we’ll lead the fight.",
      "守护您的权益，我们为您据理力争。", "Protegemos sus derechos y luchamos por usted.",
    ),
    /**
     * Production domain: to be added.
     * Used for canonical tags, Open Graph, sitemap.xml, and JSON-LD.
     * Leave blank until the public URL is confirmed.
     */
    siteUrl: "",
    mainSiteUrl: "https://tezlawfirm.com/",
  },

  pomonaOffice: {
    addressLine: "21 Rancho Camino Dr, Suite 225",
    city: "Pomona",
    state: "CA",
    zip: "91766",
    fullAddress: "21 Rancho Camino Dr, Suite 225, Pomona, CA 91766",
    ctaAddress: "21 Rancho Camino Dr Ste 225, Pomona, CA 91766, USA",
    latitude: 34.0257971,
    longitude: -117.7600517,
    mapsUrl: "https://maps.app.goo.gl/WqXBicaGQTKSXcGy5",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=34.0257971,-117.7600517&z=16&output=embed",
    hours: {
      openDays: enZh("Monday – Friday", "周一至周五", "Lunes a viernes"),
      openTime: enZh("9:00 AM – 5:00 PM", "9:00–17:00", "9:00 a. m. – 5:00 p. m."),
      closedDays: enZh("Saturday – Sunday: Closed", "周六、周日休息", "Sábado y domingo: Cerrado"),
      appointmentNote: enZh(
        "By appointment (confirm before visiting)",
        "请提前预约确认",
        "Con cita previa",
      ),
    },
  },

  contact: {
    /**
     * PHONE — leave null until the firm confirms the Pomona number.
     * A map listing may show a number that the firm has not confirmed.
     * Do not publish any phone on the site until JJ Zhang / the Pomona
     * office confirms it.
     * When ready, set phone to the confirmed display string, e.g. "(xxx) xxx-xxxx".
     */
    phone: null as string | null,
    phonePendingLabel: enZh("To be added", "待添加", "Por agregar"),
    emailPrimary: "jj@tezlawfirm.com",
    emailGeneral: "info@tezlawfirm.com",
    wechatId: "gh_03f700f08037",
    telegramUrl: "https://t.me/TEZJJBot",
    messengerUrl: "https://m.me/tezlawfirm",
  },

  /**
   * Pending Pomona-specific confirmations. Keep these labels until the
   * office supplies dedicated accounts, a confirmed intake list, and a
   * local news feed. Do not invent replacements.
   */
  pendingNotes: {
    social: enZh(
      "Firm-level links are temporarily mirrored. Pomona dedicated social accounts: To be added",
      "目前暂用事务所账号。Pomona 独立社媒账号：待添加",
      "Los enlaces de la firma se muestran de forma temporal. Redes sociales propias de Pomona: Por agregar",
    ),
    practice: enZh(
      "Pomona office practice areas are listed on the Practice Areas page.",
      "Pomona 办公室业务范围见业务范围页。",
      "Las áreas de práctica de la oficina de Pomona aparecen en la página de Áreas de práctica.",
    ),
    news: enZh(
      "Articles temporarily mirror the main firm. Pomona office local news feed: To be added",
      "目前新闻暂与主所一致。Pomona 办公室本地新闻动态：待添加",
      "Los artículos reflejan por ahora a la firma principal. Noticias locales de la oficina de Pomona: Por agregar",
    ),
  },

  /**
   * Social accounts mirrored from the tezlawfirm.com footer (firm-level).
   * Pomona-specific handles were not provided. Replace URLs here when the
   * office supplies dedicated accounts. Set enabled: false to hide a link.
   *
   * Homepage HTML also links Telegram as https://t.me/tezlawfirm.
   * Contact page and this brief specify https://t.me/TEZJJBot — that is the
   * URL used for messaging. Update if Pomona uses a different handle.
   */
  socialLinks: [
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/tezlawfirm",
      enabled: true,
      note: "Firm-level handle from tezlawfirm.com. Fill a Pomona handle here if one is issued.",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/tez_law_firm/",
      enabled: true,
      note: "Firm-level handle from tezlawfirm.com. Fill a Pomona handle here if one is issued.",
    },
    {
      id: "telegram",
      label: "Telegram",
      url: "https://t.me/TEZJJBot",
      enabled: true,
      note: "Messaging bot specified for this site. Homepage footer also lists https://t.me/tezlawfirm.",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/tezlawfirm/",
      enabled: true,
      note: "Firm-level company page from tezlawfirm.com. Fill a Pomona handle here if one is issued.",
    },
    {
      id: "messenger",
      label: "Messenger",
      url: "https://m.me/tezlawfirm",
      enabled: true,
    },
  ] satisfies SocialLink[],

  consultationFee: {
    amountUsd: 500,
    display: enZh(
      "$500 per hour, credited toward the fee if you hire the firm for that matter.",
      "每小时 500 美元；如您就该事项委托本所，咨询费可抵扣律师费。", "500 dólares por hora, que se acreditan a los honorarios si contrata a la firma para ese asunto.",
    ),
    format: enZh(
      "By appointment, in person, by phone, or by video (Zoom / WeChat video).",
      "请提前预约，可面谈、电话或视频（Zoom / 微信视频）。", "Con cita previa, en persona, por teléfono o por video (Zoom o video de WeChat).",
    ),
  },

  languages: {
    attorney: [
      { id: "en", label: enZh("English", "英语", "Inglés") },
      { id: "zh", label: enZh("Mandarin (普通话)", "普通话", "Mandarín (普通话)") },
    ],
    staffOnly: [
      {
        id: "es",
        label: enZh("Spanish", "西班牙语", "Español"),
        disclaimer: enZh(
          "Spanish help comes from office staff, not an attorney.",
          "西班牙语协助由办公室工作人员提供，并非律师。", "La asistencia en español la proporciona el personal de la oficina, no un abogado.",
        ),
      },
      {
        id: "vi",
        label: enZh("Vietnamese (by appointment)", "越南语（需预约）", "Vietnamita (con cita previa)"),
        disclaimer: enZh(
          "Vietnamese help comes from office staff, not an attorney, and is available by appointment.",
          "越南语协助由办公室工作人员提供，并非律师，且需提前预约。", "La asistencia en vietnamita la proporciona el personal de la oficina, no un abogado, y requiere cita previa.",
        ),
      },
    ],
  },

  attorney: {
    name: "JJ Zhang, Esq.",
    nameZh: "章律师",
    title: enZh("Managing Attorney", "主管律师", "Abogado a cargo"),
    honorificZh: "章律师 · 主管律师",
    foundedYear: 2021,
    barNumber: "326666",
    barAdmittedYear: 2019,
    dreBrokerNumber: "01921248",
    memberships: ["American Immigration Lawyers Association (AILA)"],
    courts: enZh(
      "U.S. Courts of Appeals for the Fifth and Ninth Circuits; U.S. District Courts for the Central, Southern, and Northern Districts of California and the District of Arizona.",
      "美国联邦第五及第九巡回上诉法院；加州中区、南区、北区联邦地区法院及亚利桑那联邦地区法院。", "Tribunales Federales de Apelaciones del Quinto y Noveno Circuito; tribunales federales de distrito del Distrito Central, Sur y Norte de California y del Distrito de Arizona.",
    ),
    education: [
      enZh("B.A., University of California, Irvine", "加州大学尔湾分校学士", "B.A., University of California, Irvine"),
      enZh(
        "J.D., Western State College of Law, 2017",
        "Western State College of Law 法学博士，2017", "J.D., Western State College of Law, 2017",
      ),
    ],
  },

  sisterOffices: [
    {
      id: "west-covina",
      name: enZh("West Covina", "West Covina", "West Covina"),
      address: "4141 S. Nogales St., Suite C102, West Covina, CA 91792",
    },
    {
      id: "city-of-industry",
      name: enZh("City of Industry", "City of Industry", "City of Industry"),
      address: "17800 Castleton St., Suite 234, City of Industry, CA 91748",
    },
    {
      id: "newport-beach",
      name: enZh("Newport Beach", "Newport Beach", "Newport Beach"),
      address: "4343 Von Karman Ave., Suite 100 K, Newport Beach, CA 92660",
    },
    {
      id: "pasadena",
      name: enZh("Pasadena", "Pasadena", "Pasadena"),
      address: "1122 E. Green St., Suite 213, Pasadena, CA 91106",
    },
    {
      id: "flushing",
      name: enZh("Flushing, New York", "纽约 Flushing", "Flushing, Nueva York"),
      address: "39-15 Main Street, Suite 418, Flushing, NY 11354",
      note: enZh("Immigration matters only", "仅办理移民业务", "Solo asuntos de inmigración"),
    },
  ] satisfies SisterOffice[],

  /** Practice categories and detail pages live in src/data/practiceAreas.ts. */

  /**
   * News / policy broadcast. Replace, disable, or add entries here.
   * Cards link to the canonical tezlawfirm.com article. Summaries are
   * general information drawn from those articles.
   */
  newsArticles: [
    {
      id: "biometrics-dec-24-2026",
      enabled: true,
      date: "2026-12-24",
      category: "immigration",
      title: enZh(
        "USCIS Suspends Dec. 24 Biometrics Appointments Nationwide 2026",
        "USCIS 暂停 2026 年 12 月 24 日全国生物识别预约", "USCIS suspende las citas de biométricos del 24 de diciembre de 2026 en todo el país",
      ),
      summary: enZh(
        "USCIS closed Application Support Centers on December 24, 2026. The firm’s article reports that affected biometrics appointments would be rescheduled and that interviews or court dates should be checked separately.",
        "USCIS 于 2026 年 12 月 24 日关闭申请支持中心。事务所文章指出，受影响的生物识别预约将重新安排；面谈或法庭日期需另行确认。", "USCIS cerró los centros de apoyo de solicitudes el 24 de diciembre de 2026. El artículo de la firma indica que las citas de biométricos afectadas se reprogramarían y que las entrevistas o fechas de tribunal deben confirmarse por separado.",
      ),
      url: "https://tezlawfirm.com/uscis-suspends-dec-24-biometrics-appointments-nationwide-2026/",
    },
    {
      id: "pa-2026-21",
      enabled: true,
      date: "2026-12-18",
      category: "policy",
      title: enZh(
        "USCIS Policy Alert PA-2026-21: Travel and Appeal Changes",
        "USCIS 政策通报 PA-2026-21：出行与上诉变化", "Alerta de política de USCIS PA-2026-21: cambios de viaje y apelación",
      ),
      summary: enZh(
        "The firm’s summary of PA-2026-21 covers advance parole and TPS travel after prior unlawful presence, a shortened BIA appeal window for many cases, address reporting, and the revised Form N-400.",
        "事务所对该通报的摘要涉及：曾有非法居留后持提前假释或 TPS 旅行证件出境、许多案件的 BIA 上诉期限缩短、地址申报，以及修订后的 N-400 表格。", "El resumen de la firma sobre PA-2026-21 cubre viajes con parole anticipado y TPS después de presencia ilegal previa, un plazo más corto de apelación ante la BIA en muchos casos, el reporte de domicilio y el Formulario N-400 revisado.",
      ),
      url: "https://tezlawfirm.com/uscis-policy-alert-pa-2026-21-travel-and-appeal-changes/",
    },
    {
      id: "ag-close-cases-2026",
      enabled: true,
      date: "2026-12-11",
      category: "courts",
      title: enZh(
        "AG Strips Immigration Judges’ Power to Close Cases 2026",
        "司法部长限制移民法官终结案件的权力（2026）", "El fiscal general limita la facultad de los jueces de inmigración para cerrar casos (2026)",
      ),
      summary: enZh(
        "Matter of F-B-, issued December 11, 2026, limits administrative closure and termination to narrow regulatory situations. People with pending immigration-court cases should confirm hearing dates.",
        "2026 年 12 月 11 日作出的 Matter of F-B- 将行政终结与案件终止限于法规列明的狭窄情形。有移民法庭未决案件者应确认开庭日期。", "Matter of F-B-, emitido el 11 de diciembre de 2026, limita el cierre administrativo y la terminación a situaciones reglamentarias estrechas. Quienes tengan casos pendientes en el tribunal de inmigración deben confirmar las fechas de audiencia.",
      ),
      url: "https://tezlawfirm.com/ag-strips-immigration-judges-power-to-close-cases-2026/",
    },
    {
      id: "eb5-increase-2027",
      enabled: true,
      date: "2026-12",
      category: "eb5",
      title: enZh(
        "EB-5 Investment Increase Jan 1, 2027: US Immigration Guide",
        "EB-5 投资额将于 2027 年 1 月 1 日上调：美国移民指南", "Aumento de la inversión EB-5 el 1 de enero de 2027: guía de inmigración a EE. UU.",
      ),
      summary: enZh(
        "The firm’s guide reports that Forms I-526 and I-526E filed on or after January 1, 2027 are subject to higher minimum investment amounts, and that filing date—not the date funds were wired—generally controls.",
        "事务所指南指出，2027 年 1 月 1 日或之后递交的 I-526 与 I-526E 适用更高的最低投资额；通常以递交日期而非汇款日期为准。", "La guía de la firma indica que los Formularios I-526 e I-526E presentados el 1 de enero de 2027 o después están sujetos a montos mínimos de inversión más altos, y que por lo general rige la fecha de presentación, no la fecha de la transferencia.",
      ),
      url: "https://tezlawfirm.com/eb-5-investment-increase-jan-1-2027-us-immigration-guide/",
    },
    {
      id: "uscis-december-2026",
      enabled: true,
      date: "2026-12-21",
      category: "policy",
      title: enZh(
        "USCIS December 2026 Policy Changes",
        "USCIS 2026 年 12 月政策变化", "Cambios de política de USCIS en diciembre de 2026",
      ),
      summary: enZh(
        "A roundup of December 2026 USCIS changes discussed by the firm: PA-2026-21 travel rules, the revised N-400, and USCIS accepting only the April 22, 2026 edition of Form I-131 from December 21, 2026.",
        "事务所汇总的 2026 年 12 月 USCIS 变化：PA-2026-21 出行规则、修订后的 N-400，以及自 2026 年 12 月 21 日起仅接受 2026 年 4 月 22 日版 I-131。", "Un resumen de los cambios de USCIS de diciembre de 2026 comentados por la firma: reglas de viaje de PA-2026-21, el N-400 revisado, y que desde el 21 de diciembre de 2026 USCIS solo acepta la edición del 22 de abril de 2026 del Formulario I-131.",
      ),
      url: "https://tezlawfirm.com/uscis-december-2026-policy-changes-what-to-know-nationwide/",
    },
    {
      id: "fifth-circuit-90-days",
      enabled: true,
      date: "2026-07-02",
      category: "courts",
      title: enZh(
        "5th Circuit Limits Immigrant Detention to 90 Days: 2026",
        "第五巡回法院将移民羁押限制在 90 天：2026", "El Quinto Circuito limita la detención de inmigrantes a 90 días: 2026",
      ),
      summary: enZh(
        "The firm’s article describes a July 2, 2026 Fifth Circuit ruling that long-resident undocumented immigrants held 90 days or more may seek an individualized bond hearing. The ruling does not itself order release.",
        "事务所文章介绍 2026 年 7 月 2 日第五巡回法院裁决：长期居住、被羁押满 90 天或以上的无证移民可寻求个别化保释听证。该裁决本身并不命令释放。", "El artículo de la firma describe una decisión del Quinto Circuito del 2 de julio de 2026 según la cual inmigrantes indocumentados con residencia prolongada detenidos 90 días o más pueden pedir una audiencia de fianza individualizada. La decisión no ordena por sí sola la liberación.",
      ),
      url: "https://tezlawfirm.com/5th-circuit-limits-immigrant-detention-to-90-days-2026/",
    },
  ] satisfies NewsArticle[],

  onlineServiceCategories: [
    {
      id: "immigration",
      enabled: true,
      title: enZh("Immigration (USCIS)", "移民（USCIS）", "Inmigración (USCIS)"),
      intro: enZh(
        "Citizenship, green cards, family petitions, work and travel permits, DACA, TPS, and records requests. Applicants anywhere in the U.S.",
        "入籍、绿卡、亲属申请、工作与旅行许可、DACA、TPS 及档案调取。适用于全美申请人。", "Ciudadanía, tarjetas de residencia, peticiones familiares, permisos de trabajo y viaje, DACA, TPS y solicitudes de expedientes. Solicitantes en cualquier lugar de EE. UU.",
      ),
      feeNote: enZh(
        "USCIS filing fees are paid by you directly to USCIS and are not included.",
        "USCIS 申请费由您直接向 USCIS 缴纳，不含在本所费用内。", "Las tarifas de presentación de USCIS las paga usted directamente a USCIS y no están incluidas.",
      ),
      services: [
        { id: "n400", name: enZh("Citizenship (naturalization), Form N-400", "入籍申请，N-400 表", "Ciudadanía (naturalización), Formulario N-400"), fee: enZh("$750", "$750", "$750") },
        { id: "n600", name: enZh("Certificate of citizenship, Form N-600", "公民身份证明，N-600 表", "Certificado de ciudadanía, Formulario N-600"), fee: enZh("$750", "$750", "$750") },
        { id: "n565", name: enZh("Replacement naturalization or citizenship certificate, Form N-565", "补发入籍或公民证书，N-565 表", "Reemplazo del certificado de naturalización o ciudadanía, Formulario N-565"), fee: enZh("$350", "$350", "$350") },
        { id: "family-gc", name: enZh("Family green card in the U.S. (I-130, I-485, I-864, I-765, I-131)", "美国境内亲属绿卡（I-130、I-485、I-864、I-765、I-131）", "Tarjeta de residencia familiar en EE. UU. (I-130, I-485, I-864, I-765, I-131)"), fee: enZh("$2,500", "$2,500", "$2,500") },
        { id: "i130", name: enZh("Petition for a relative abroad, Form I-130", "境外亲属申请，I-130 表", "Petición para un familiar en el extranjero, Formulario I-130"), fee: enZh("$950", "$950", "$950") },
        { id: "i129f", name: enZh("Fiancé(e) visa petition, Form I-129F", "未婚夫/妻签证申请，I-129F 表", "Petición de visa de prometido(a), Formulario I-129F"), fee: enZh("$1,200", "$1,200", "$1,200") },
        { id: "i751", name: enZh("Remove conditions on a marriage green card, Form I-751", "解除婚姻绿卡条件，I-751 表", "Quitar condiciones de una tarjeta de residencia por matrimonio, Formulario I-751"), fee: enZh("$1,200", "$1,200", "$1,200") },
        { id: "i90", name: enZh("Green card renewal or replacement, Form I-90", "绿卡更新或补发，I-90 表", "Renovación o reemplazo de la tarjeta de residencia, Formulario I-90"), fee: enZh("$350", "$350", "$350") },
        { id: "i864", name: enZh("Affidavit of support only (Form I-864 or I-864A), one sponsor", "仅经济担保书（I-864 或 I-864A），一名担保人", "Solo declaración jurada de sostenimiento (Formulario I-864 o I-864A), un patrocinador"), fee: enZh("$350", "$350", "$350") },
        { id: "i765", name: enZh("Work permit, Form I-765", "工作许可，I-765 表", "Permiso de trabajo, Formulario I-765"), fee: enZh("$350", "$350", "$350") },
        { id: "i131", name: enZh("Travel document: advance parole or re-entry permit, Form I-131", "旅行证件：提前假释或回美证，I-131 表", "Documento de viaje: parole anticipado o permiso de reingreso, Formulario I-131"), fee: enZh("$450", "$450", "$450") },
        { id: "i539", name: enZh("Extend or change status, Form I-539", "延期或转换身份，I-539 表", "Extender o cambiar estatus, Formulario I-539"), fee: enZh("$650", "$650", "$650") },
        { id: "daca", name: enZh("DACA renewal (Forms I-821D and I-765)", "DACA 更新（I-821D 与 I-765 表）", "Renovación de DACA (Formularios I-821D e I-765)"), fee: enZh("$450", "$450", "$450") },
        { id: "tps", name: enZh("Temporary Protected Status (Form I-821, with Form I-765 for a work permit)", "临时保护身份（I-821 表，工作许可另附 I-765）", "Estatus de Protección Temporal (Formulario I-821, con Formulario I-765 para permiso de trabajo)"), fee: enZh("$650", "$650", "$650") },
        { id: "foia", name: enZh("Immigration records request (FOIA) to USCIS, CBP, or the immigration court", "向 USCIS、CBP 或移民法庭调取移民档案（FOIA）", "Solicitud de expedientes migratorios (FOIA) a USCIS, CBP o el tribunal de inmigración"), fee: enZh("$350", "$350", "$350") },
      ],
    },
    {
      id: "injury",
      enabled: true,
      title: enZh("Car accident injuries", "车祸人身伤害", "Lesiones por accidente de auto"),
      intro: enZh(
        "No attorney’s fee unless money is recovered for you.",
        "除非为您追回赔偿，否则不收取律师费。", "No hay honorarios de abogado salvo que se recupere dinero para usted.",
      ),
      feeNote: enZh(
        "The fee is a percentage of what is recovered. The firm advances case costs, which are repaid from the recovery; if nothing is recovered, you owe nothing: no fee and no costs.",
        "律师费按追回金额的一定比例收取。本所垫付案件成本，从赔偿中偿还；如未追回任何款项，您无需支付律师费或成本。", "Los honorarios son un porcentaje de lo recuperado. La firma adelanta los costos del caso, que se reembolsan con la recuperación; si no se recupera nada, usted no debe nada: ni honorarios ni costos.",
      ),
      services: [
        { id: "car-accident", name: enZh("Car accident injury claim", "车祸人身伤害索赔", "Reclamo por lesiones en accidente de auto"), fee: enZh("Contingency fee", "风险代理收费", "Honorarios de contingencia"), href: "/practice-areas/car-accidents/" },
      ],
    },
  ] satisfies OnlineCategory[],
} as const;

export function t(locale: Locale, value: Localized): string {
  return value[locale];
}

export function enabledPracticeAreas() {
  return practiceCategories;
}

export function enabledNews(): NewsArticle[] {
  return siteConfig.newsArticles.filter((article) => article.enabled);
}

export function enabledSocialLinks(): SocialLink[] {
  return siteConfig.socialLinks.filter((link) => link.enabled && link.url);
}

export function enabledOnlineCategories(): OnlineCategory[] {
  return siteConfig.onlineServiceCategories.filter((category) => category.enabled);
}

export function phoneLabel(locale: Locale): string {
  return siteConfig.contact.phone ?? siteConfig.contact.phonePendingLabel[locale];
}

export function hoursLine(locale: Locale): string {
  const days = siteConfig.pomonaOffice.hours.openDays[locale];
  const time = siteConfig.pomonaOffice.hours.openTime[locale];
  return locale === "zh" ? `${days} ${time}` : `${days}, ${time}`;
}

export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (clean === "/zh/" || clean === "/es/") return "/";
  if (clean.startsWith("/zh/")) return clean.slice(3);
  if (clean.startsWith("/es/")) return clean.slice(3);
  return clean;
}

export function localePath(locale: Locale, path = "/"): string {
  const normalized = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  if (locale === "zh") {
    return normalized === "/" ? "/zh/" : `/zh${normalized}`;
  }
  if (locale === "es") {
    return normalized === "/" ? "/es/" : `/es${normalized}`;
  }
  return normalized;
}

export function switchLocalePath(locale: Locale, pathname: string): string {
  return localePath(locale, stripLocalePrefix(pathname));
}
