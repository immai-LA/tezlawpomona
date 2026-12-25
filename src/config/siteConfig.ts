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
      "These 9 groups currently mirror the main firm. Pomona office case acceptance list: To be added / confirmed",
      "目前 9 个业务组暂与主所一致。Pomona 办公室实际受理清单：待添加/确认",
      "Estos 9 grupos reflejan por ahora a la firma principal. Lista confirmada de casos de la oficina de Pomona: Por agregar / confirmar",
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

  /**
   * Practice groups. Toggle `enabled` to add or remove a group everywhere.
   * Toggle `pomonaIntake` to change the Pomona intake badge without hiding
   * the group. Pomona office case acceptance list: to be added / confirmed.
   */
  practiceAreas: [
    {
      id: "immigration-family",
      enabled: true,
      pomonaIntake: true,
      slug: "immigration-individuals-families",
      title: enZh(
        "Immigration for individuals and families",
        "个人与家庭移民", "Inmigración para personas y familias",
      ),
      summary: enZh(
        "Family petitions, removal defense, and federal court options when a case stalls or a person is detained.",
        "亲属申请、递解出境抗辩，以及案件久拖或当事人被羁押时的联邦法院途径。", "Peticiones familiares, defensa contra la deportación y opciones en tribunales federales cuando un caso se retrasa o una persona está detenida.",
      ),
      bullets: [
        enZh("Family petitions and green cards", "亲属移民申请与绿卡", "Peticiones familiares y tarjetas de residencia"),
        enZh("Removal defense, asylum, and bond", "递解出境抗辩、庇护与保释", "Defensa contra la deportación, asilo y fianza"),
        enZh("Federal habeas and mandamus", "联邦人身保护令与强制令", "Hábeas corpus y mandamus federales"),
      ],
    },
    {
      id: "immigration-business",
      enabled: true,
      pomonaIntake: true,
      slug: "business-investor-immigration",
      title: enZh("Business and investor immigration", "商业与投资移民", "Inmigración de negocios e inversionistas"),
      summary: enZh(
        "EB-5 and employment-based filings for investors, employers, and treaty visitors.",
        "为投资人、雇主及条约国商务访客办理 EB-5 与职业移民申请。", "Trámites EB-5 y por empleo para inversionistas, empleadores y visitantes de países con tratado.",
      ),
      bullets: [
        enZh("EB-5 petitions and RFE responses", "EB-5 申请及补件回复", "Peticiones EB-5 y respuestas a solicitudes de evidencia"),
        enZh("H-1B, L-1, and EB-1/2/3", "H-1B、L-1 及 EB-1/2/3", "H-1B, L-1 y EB-1/2/3"),
        enZh("E-1, E-2, and B-1", "E-1、E-2 及 B-1", "E-1, E-2 y B-1"),
      ],
    },
    {
      id: "disputes",
      enabled: true,
      pomonaIntake: true,
      slug: "disputes-litigation",
      title: enZh("Disputes and litigation", "纠纷与诉讼", "Disputas y litigio"),
      summary: enZh(
        "Contract, partnership, agency, and landlord-tenant matters in Southern California.",
        "南加州合同、合伙、行政机关及房东租客纠纷。", "Asuntos de contratos, sociedades, agencias y propietarios e inquilinos en el sur de California.",
      ),
      bullets: [
        enZh("Contract and partnership disputes", "合同及合伙纠纷", "Disputas de contratos y de socios"),
        enZh("Cases against government agencies", "针对政府机关的案件", "Casos contra agencias gubernamentales"),
        enZh("Landlord–tenant and evictions", "房东租客与驱逐案件", "Propietarios e inquilinos, y desalojos"),
      ],
    },
    {
      id: "personal-injury",
      enabled: true,
      pomonaIntake: true,
      slug: "personal-injury",
      title: enZh("Personal injury", "人身伤害", "Lesiones personales"),
      summary: enZh(
        "Vehicle collisions and injury claims in Southern California counties.",
        "南加州各县车辆碰撞及其他人身伤害索赔。", "Choques de vehículos y reclamos por lesiones en condados del sur de California.",
      ),
      bullets: [
        enZh("Vehicle collisions and injury claims", "车辆碰撞与伤害索赔", "Choques de vehículos y reclamos por lesiones"),
        enZh("Records, liens, and insurer contact", "病历、留置权与保险公司沟通", "Expedientes, gravámenes y contacto con aseguradoras"),
        enZh("Southern California counties", "南加州各县", "Condados del sur de California"),
      ],
    },
    {
      id: "real-estate",
      enabled: true,
      pomonaIntake: true,
      slug: "real-estate-construction",
      title: enZh("Real estate and construction", "房地产与建筑工程", "Bienes raíces y construcción"),
      summary: enZh(
        "Purchases, title disputes, and construction contracts for owners and developers.",
        "为业主与开发商处理买卖、产权纠纷及工程合同。", "Compras, disputas de títulos y contratos de construcción para propietarios y desarrolladores.",
      ),
      bullets: [
        enZh("Purchases and sales", "房产买卖", "Compras y ventas"),
        enZh("Title and co-owner disputes", "产权与共有人纠纷", "Disputas de títulos y entre copropietarios"),
        enZh("Construction contracts and permits", "工程合同与许可", "Contratos de construcción y permisos"),
      ],
    },
    {
      id: "private-client",
      enabled: true,
      pomonaIntake: true,
      slug: "private-client",
      title: enZh("Private client", "私人客户", "Clientes privados"),
      summary: enZh(
        "Wills, trusts, marital agreements, and planning for families with assets in more than one country.",
        "遗嘱、信托、婚姻协议，以及资产分布在不同国家的家庭规划。", "Testamentos, fideicomisos, acuerdos matrimoniales y planificación para familias con bienes en más de un país.",
      ),
      bullets: [
        enZh("Wills and living trusts", "遗嘱与生前信托", "Testamentos y fideicomisos en vida"),
        enZh(
          "Premarital and postmarital agreements",
          "婚前及婚后协议", "Acuerdos prenupciales y postnupciales",
        ),
        enZh("Cross-border assets", "跨境资产", "Bienes transfronterizos"),
      ],
    },
    {
      id: "ip",
      enabled: true,
      pomonaIntake: true,
      slug: "intellectual-property",
      title: enZh("Intellectual property", "知识产权", "Propiedad intelectual"),
      summary: enZh(
        "Trademarks, copyrights, patents with a registered practitioner, and IP terms in business deals.",
        "商标、版权、与注册执业人员合作的专利事务，以及商业交易中的知识产权条款。", "Marcas, derechos de autor, patentes con un profesional registrado y cláusulas de propiedad intelectual en negocios.",
      ),
      bullets: [
        enZh("Trademarks and copyrights", "商标与版权", "Marcas y derechos de autor"),
        enZh(
          "Patents with a registered practitioner",
          "与注册执业人员合作办理专利", "Patentes con un profesional registrado",
        ),
        enZh("IP in business deals", "商业交易中的知识产权", "Propiedad intelectual en negocios"),
      ],
    },
    {
      id: "public-companies",
      enabled: true,
      pomonaIntake: true,
      slug: "public-companies",
      title: enZh("Public companies", "上市公司", "Empresas públicas"),
      summary: enZh(
        "OTC reporting, Nasdaq uplisting readiness, and coordination with the deal team.",
        "OTC 信息披露、纳斯达克转板准备，以及与交易团队的协作。", "Informes OTC, preparación para pasar a Nasdaq y coordinación con el equipo de la operación.",
      ),
      bullets: [
        enZh("OTC reporting compliance", "OTC 信息披露合规", "Cumplimiento de informes OTC"),
        enZh("Nasdaq uplisting readiness", "纳斯达克转板准备", "Preparación para pasar a Nasdaq"),
        enZh("Deal-team coordination", "交易团队协作", "Coordinación con el equipo de la operación"),
      ],
    },
    {
      id: "criminal-defense",
      enabled: true,
      pomonaIntake: true,
      slug: "criminal-defense",
      title: enZh("Criminal defense", "刑事辩护", "Defensa penal"),
      summary: enZh(
        "DUI, misdemeanor, and felony cases in California courts, with review of immigration consequences.",
        "加州法院的酒驾、轻罪与重罪案件，并审查移民后果。", "Casos de DUI, delitos menores y graves en tribunales de California, con revisión de consecuencias migratorias.",
      ),
      bullets: [
        enZh("DUI, including the DMV hearing", "酒驾案件，含 DMV 听证", "DUI, incluida la audiencia del DMV"),
        enZh("Misdemeanor and felony defense", "轻罪与重罪辩护", "Defensa de delitos menores y graves"),
        enZh(
          "Immigration-consequence review before a plea",
          "认罪前审查移民后果", "Revisión de consecuencias migratorias antes de una declaración",
        ),
      ],
    },
  ] satisfies PracticeArea[],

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
      id: "landlords",
      enabled: true,
      title: enZh("Landlords and property managers", "房东与物业经理", "Propietarios y administradores"),
      intro: enZh(
        "Leases, notices, and uncontested evictions. Confirm county coverage with the Pomona office before starting.",
        "租约、通知与无争议驱逐。开始前请向 Pomona 办公室确认所涉县是否受理。", "Arrendamientos, avisos y desalojos no disputados. Confirme la cobertura del condado con la oficina de Pomona antes de comenzar.",
      ),
      feeNote: enZh(
        "Prices: residential · commercial. Court costs (filing, process service, sheriff) are extra.",
        "价格：住宅 · 商业。法院费用（立案、送达、警长执行）另计。", "Precios: residencial · comercial. Los costos judiciales (presentación, notificación y sheriff) son aparte.",
      ),
      services: [
        { id: "notice-pay", name: enZh("3-day notice to pay rent or quit", "三日期限支付租金或迁离通知", "Aviso de 3 días para pagar la renta o desocupar"), fee: enZh("$195 · $245", "$195 · $245", "$195 · $245") },
        { id: "notice-covenant", name: enZh("3-day notice to perform covenant or quit (lease violation)", "三日期限履行租约或迁离通知（违约）", "Aviso de 3 días para cumplir el contrato o desocupar (incumplimiento)"), fee: enZh("$245 · $295", "$245 · $295", "$245 · $295") },
        { id: "ud", name: enZh("Uncontested eviction lawsuit (unlawful detainer)", "无争议驱逐诉讼（非法占有）", "Demanda de desalojo no disputada (detención ilegal)"), fee: enZh("$895 · $1,295", "$895 · $1,295", "$895 · $1,295") },
        { id: "lease", name: enZh("Residential lease (California)", "住宅租约（加州）", "Contrato de arrendamiento residencial (California)"), fee: enZh("$350", "$350", "$350") },
      ],
    },
    {
      id: "estates",
      enabled: true,
      title: enZh("Wills, trusts, powers of attorney, and estates", "遗嘱、信托、授权书与遗产", "Testamentos, fideicomisos, poderes y sucesiones"),
      intro: enZh(
        "Plan ahead, update a trust, transfer a home, or settle a loved one’s property without full probate. California property.",
        "预先规划、更新信托、过户住宅，或以简易程序处理亲人财产。适用于加州财产。", "Planifique con anticipación, actualice un fideicomiso, transfiera una vivienda o resuelva los bienes de un ser querido sin sucesión completa. Bienes en California.",
      ),
      feeNote: enZh(
        "Wills and trusts: one person · couple. County recording fees and transfer tax are extra; the spousal property petition’s court fee ($435) is collected with the flat fee.",
        "遗嘱与信托：一人 · 夫妻。县登记费与过户税另计；配偶财产申请的法院费（435 美元）与固定费用一并收取。", "Testamentos y fideicomisos: una persona · pareja. Las tarifas de registro del condado y el impuesto de transferencia son aparte; la tarifa judicial de la petición de bienes conyugales (435 dólares) se cobra junto con la tarifa fija.",
      ),
      services: [
        { id: "will", name: enZh("Will package", "遗嘱套餐", "Paquete de testamento"), fee: enZh("$795 · $1,195", "$795 · $1,195", "$795 · $1,195") },
        { id: "trust", name: enZh("Living trust package", "生前信托套餐", "Paquete de fideicomiso en vida"), fee: enZh("$1,950 · $2,750", "$1,950 · $2,750", "$1,950 · $2,750") },
        { id: "tod", name: enZh("Transfer-on-death deed", "死亡时转移契据", "Escritura de transferencia al fallecer"), fee: enZh("$395", "$395", "$395") },
        { id: "poa", name: enZh("Power of attorney and advance health care directive (one person)", "授权书与预先医疗指示（一人）", "Poder y directiva anticipada de atención médica (una persona)"), fee: enZh("$395", "$395", "$395") },
        { id: "trust-amend", name: enZh("Amendment to an existing living trust", "现有生前信托修订", "Enmienda a un fideicomiso en vida existente"), fee: enZh("$750", "$750", "$750") },
        { id: "cert-trust", name: enZh("Certification of trust (Probate Code § 18100.5)", "信托证明（遗嘱认证法典第 18100.5 条）", "Certificación de fideicomiso (Código de Sucesiones § 18100.5)"), fee: enZh("$295", "$295", "$295") },
        { id: "deed", name: enZh("Grant deed or quitclaim deed", "授予契据或放弃权利契据", "Escritura de concesión o de renuncia"), fee: enZh("$495", "$495", "$495") },
        { id: "small-estate", name: enZh("Small estate affidavit (Probate Code § 13100)", "小额遗产宣誓书（遗嘱认证法典第 13100 条）", "Declaración jurada de sucesión menor (Código de Sucesiones § 13100)"), fee: enZh("$495", "$495", "$495") },
        { id: "spousal", name: enZh("Spousal property petition (form DE-221)", "配偶财产申请（DE-221 表）", "Petición de bienes conyugales (formulario DE-221)"), fee: enZh("$1,500", "$1,500", "$1,500") },
        { id: "joint-tenant", name: enZh("Affidavit of death of joint tenant", "联权共有人死亡宣誓书", "Declaración jurada de fallecimiento de cotitular conjunto"), fee: enZh("$395", "$395", "$395") },
      ],
    },
    {
      id: "family-court",
      enabled: true,
      title: enZh("Marriage, divorce, and name change", "婚姻、离婚与改名", "Matrimonio, divorcio y cambio de nombre"),
      intro: enZh(
        "Prenups and postnups, uncontested divorce with no children, and adult name changes. Confirm county coverage with the Pomona office.",
        "婚前与婚后协议、无子女且条款已达成一致的无争议离婚，以及成人改名。请向 Pomona 办公室确认所涉县。", "Acuerdos prenupciales y postnupciales, divorcio no disputado sin hijos y cambios de nombre de adultos. Confirme la cobertura del condado con la oficina de Pomona.",
      ),
      feeNote: enZh(
        "Court filing fee ($435) collected with the flat fee; newspaper publication for a name change is extra.",
        "法院立案费（435 美元）与固定费用一并收取；改名的报纸公告费另计。", "La tarifa de presentación judicial (435 dólares) se cobra junto con la tarifa fija; la publicación en periódico para un cambio de nombre es aparte.",
      ),
      services: [
        { id: "prenup", name: enZh("Premarital or postmarital agreement", "婚前或婚后协议", "Acuerdo prenupcial o postnupcial"), fee: enZh("$2,500", "$2,500", "$2,500") },
        { id: "divorce", name: enZh("Uncontested divorce, no children, terms agreed", "无争议离婚，无子女，条款已约定", "Divorcio no disputado, sin hijos, términos acordados"), fee: enZh("$1,500", "$1,500", "$1,500") },
        { id: "name-change", name: enZh("Adult name change", "成人改名", "Cambio de nombre de adulto"), fee: enZh("$750", "$750", "$750") },
      ],
    },
    {
      id: "business",
      enabled: true,
      title: enZh("Business and brand", "商业与品牌", "Negocios y marca"),
      intro: enZh(
        "Form, run, or close a company, register a business name, and protect a brand. Trademark and copyright: anywhere in the U.S.",
        "设立、运营或注销公司，登记商号，并保护品牌。商标与版权适用于全美。", "Constituya, opere o cierre una empresa, registre un nombre comercial y proteja una marca. Marcas y derechos de autor: en cualquier lugar de EE. UU.",
      ),
      feeNote: enZh(
        "State, county, USPTO, and Copyright Office fees are extra.",
        "州、县、USPTO 及版权局费用另计。", "Las tarifas estatales, del condado, de la USPTO y de la Oficina de Derechos de Autor son aparte.",
      ),
      services: [
        { id: "llc1", name: enZh("LLC with one owner", "一人有限责任公司", "LLC con un solo dueño"), fee: enZh("$995", "$995", "$995") },
        { id: "llc2", name: enZh("LLC with two or more owners", "两名及以上所有人的有限责任公司", "LLC con dos o más dueños"), fee: enZh("$1,495", "$1,495", "$1,495") },
        { id: "corp", name: enZh("Corporation", "股份公司", "Corporación"), fee: enZh("$1,295", "$1,295", "$1,295") },
        { id: "dba", name: enZh("Fictitious business name (DBA) statement", "虚构商号（DBA）声明", "Declaración de nombre comercial ficticio (DBA)"), fee: enZh("$295", "$295", "$295") },
        { id: "tm", name: enZh("U.S. trademark registration", "美国商标注册", "Registro de marca en EE. UU."), fee: enZh("$750 + USPTO fee $350 per class", "$750 + 每类 USPTO 费用 $350", "$750 + tarifa USPTO de $350 por clase") },
        { id: "cr", name: enZh("Copyright registration, one work", "版权登记，一件作品", "Registro de derechos de autor, una obra"), fee: enZh("$350", "$350", "$350") },
        { id: "s-corp", name: enZh("S corporation election (IRS Form 2553)", "S 公司选择（IRS 2553 表）", "Elección de corporación S (Formulario 2553 del IRS)"), fee: enZh("$250", "$250", "$250") },
        { id: "close", name: enZh("Close a California LLC or corporation", "注销加州有限责任公司或股份公司", "Cerrar una LLC o corporación de California"), fee: enZh("$595", "$595", "$595") },
      ],
    },
    {
      id: "apostille",
      enabled: true,
      title: enZh("Documents for use abroad", "境外使用文件", "Documentos para uso en el extranjero"),
      intro: enZh("Apostilles and Taiwan authentication.", "海牙认证与台湾验证。", "Apostillas y autenticación para Taiwán."),
      feeNote: enZh(
        "Per document. Government fee and tracked return shipping included.",
        "按文件计费。含政府费用与可追踪回邮。", "Por documento. Incluye la tarifa gubernamental y el envío de regreso con seguimiento.",
      ),
      services: [
        { id: "apostille-ca", name: enZh("Apostille for a California document", "加州文件海牙认证", "Apostilla para un documento de California"), fee: enZh("$195", "$195", "$195") },
        { id: "apostille-fed", name: enZh("Apostille for a federal document", "联邦文件海牙认证", "Apostilla para un documento federal"), fee: enZh("$195", "$195", "$195") },
        { id: "taiwan", name: enZh("Authentication for use in Taiwan (TECO)", "台湾使用验证（台北经济文化办事处）", "Autenticación para uso en Taiwán (TECO)"), fee: enZh("$195", "$195", "$195") },
      ],
    },
    {
      id: "disputes-records",
      enabled: true,
      title: enZh("Disputes and criminal records", "纠纷与刑事记录", "Disputas y antecedentes penales"),
      intro: enZh(
        "A demand letter, small claims coaching, or clearing a California conviction. Confirm county coverage for expungement with the Pomona office.",
        "催告函、小额索赔辅导，或清除加州定罪记录。清除记录所涉县请向 Pomona 办公室确认。", "Una carta de requerimiento, orientación para reclamos menores o eliminación de una condena en California. Confirme la cobertura del condado para la eliminación con la oficina de Pomona.",
      ),
      feeNote: enZh("Court and government fees are extra. California matters.", "法院及政府费用另计。加州事项。", "Las tarifas judiciales y gubernamentales son aparte. Asuntos de California."),
      services: [
        { id: "demand", name: enZh("Demand letter", "催告函", "Carta de requerimiento"), fee: enZh("$350", "$350", "$350") },
        { id: "small-claims", name: enZh("Small claims coaching (California)", "小额索赔辅导（加州）", "Orientación para reclamos menores (California)"), fee: enZh("$350", "$350", "$350") },
        { id: "expunge", name: enZh("Expungement (Penal Code § 1203.4 dismissal), one case", "清除定罪记录（刑法第 1203.4 条撤销），一案", "Eliminación de antecedentes (desestimación según el Código Penal § 1203.4), un caso"), fee: enZh("$1,500", "$1,500", "$1,500") },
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
        { id: "car-accident", name: enZh("Car accident injury claim", "车祸人身伤害索赔", "Reclamo por lesiones en accidente de auto"), fee: enZh("Contingency fee", "风险代理收费", "Honorarios de contingencia") },
      ],
    },
  ] satisfies OnlineCategory[],
} as const;

export function t(locale: Locale, value: Localized): string {
  return value[locale];
}

export function enabledPracticeAreas(): PracticeArea[] {
  return siteConfig.practiceAreas.filter((area) => area.enabled);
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
