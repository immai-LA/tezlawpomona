import type { Locale, Localized } from "@/config/siteConfig";

const L = (en: string, zh: string, es: string): Localized => ({ en, zh, es });

export const ui = {
  nav: {
    home: L("Home", "首页", "Inicio"),
    practice: L("Practice Areas", "业务范围", "Práctica"),
    attorney: L("Attorney", "律师", "Abogado"),
    immigration: L("Immigration", "移民", "Inmigración"),
    online: L("Services", "服务", "Servicios"),
    news: L("News", "新闻", "Noticias"),
    about: L("About", "关于", "Nosotros"),
    faq: L("FAQ", "常见问题", "Preguntas"),
    contact: L("Contact", "联系", "Contacto"),
    book: L("Request consultation", "预约咨询", "Solicitar consulta"),
    menu: L("Menu", "菜单", "Menú"),
    close: L("Close", "关闭", "Cerrar"),
  },
  cta: {
    contactPomona: L("Contact Pomona Office", "联系 Pomona 办公室", "Contactar la oficina de Pomona"),
    explore: L("Explore Practice Areas", "查看业务范围", "Ver áreas de práctica"),
    book: L("Request consultation", "预约咨询", "Solicitar consulta"),
  },
  footer: {
    advertising: L("Attorney Advertising", "律师广告", "Publicidad de abogados"),
    licenseeEn: "Attorney JJ Zhang is an active licensee of the State Bar of California.",
    licenseeZh: "章诚（JJ Zhang）律师是加州律师协会的现任执业律师。",
    licenseeEs:
      "Tez Law P.C. — JJ Zhang, Esq., licenciado activo del Colegio de Abogados de California, n.º 326666.",
    general: L(
      "General information only, not legal advice. Contacting the firm does not create an attorney-client relationship. Prior results do not guarantee a similar outcome, and no particular result is promised.",
      "本网站仅供一般参考，不构成法律意见。联系本所并不因此建立律师与客户关系。过往结果不保证类似结果，本所不对任何特定结果作出承诺。",
      "Solo información general, no asesoría legal. Contactar a la firma no crea una relación abogado-cliente. Los resultados anteriores no garantizan un resultado similar, y no se promete ningún resultado en particular.",
    ),
    sister: L("Sister offices", "其他办公室", "Oficinas hermanas"),
    sisterNote: L(
      "Secondary reference only. This site features the Pomona office.",
      "仅作次要参考。本网站以 Pomona 办公室为主。",
      "Solo referencia secundaria. Este sitio presenta la oficina de Pomona.",
    ),
    rights: L("All rights reserved.", "保留所有权利。", "Todos los derechos reservados."),
    tradeName: L(
      "TEZ Law Firm is a trade name of Tez Law P.C.",
      "TEZ Law Firm 是 Tez Law P.C. 的商号。",
      "TEZ Law Firm es un nombre comercial de Tez Law P.C.",
    ),
    languages: L(
      "Attorneys practice in English and Mandarin. Spanish and Vietnamese assistance is provided by office staff (not an attorney); Vietnamese by appointment.",
      "律师以英语和普通话执业。西班牙语与越南语协助由办公室工作人员提供（并非律师）；越南语需提前预约。",
      "Los abogados ejercen en inglés y mandarín. Asistencia en español y vietnamita proporcionada por personal de la oficina (no por un abogado); vietnamita con cita previa.",
    ),
    zara: L(
      "Zara is an automated digital assistant, not a lawyer, and does not give legal advice.",
      "Zara 是自动数字助理，不是律师，也不提供法律意见。",
      "Zara es un asistente digital automatizado, no es abogado y no da asesoría legal.",
    ),
  },
  common: {
    comingSoon: L("To be added", "待添加", "Por agregar"),
    copy: L("Copy", "复制", "Copiar"),
    copied: L("Copied", "已复制", "Copiado"),
    openMaps: L("Open in Google Maps", "在 Google 地图中打开", "Abrir en Google Maps"),
    byAppointment: L("By appointment", "请提前预约", "Con cita previa"),
    pomonaIntake: L("To be confirmed", "待确认", "Por confirmar"),
    confirmIntake: L("To be confirmed", "待确认", "Por confirmar"),
    readMain: L("Read on tezlawfirm.com", "阅读 tezlawfirm.com 原文", "Leer en tezlawfirm.com"),
    generalInfo: L(
      "General information only, not legal advice. Rules change; verify with counsel.",
      "仅供一般参考，不构成法律意见。规则会变化，请向律师核实。",
      "Solo información general, no asesoría legal. Las reglas cambian; verifique con un abogado.",
    ),
    viewAllNews: L("View all news", "查看全部新闻", "Ver todas las noticias"),
  },
};

export const homeCopy = {
  eyebrow: L(
    "Pomona Office · 21 Rancho Camino Dr, Suite 225",
    "Pomona 办公室 · 21 Rancho Camino Dr, Suite 225",
    "Oficina de Pomona · 21 Rancho Camino Dr, Suite 225",
  ),
  intro: L(
    "TEZ Law Firm — Pomona Office represents individuals, families, investors, and companies in matters this office can take. Attorneys work in English and Mandarin. Spanish and Vietnamese help comes from office staff, not an attorney.",
    "章诚律师事务所 Pomona 办公室为个人、家庭、投资人及企业办理本办公室可以处理的事务。律师以英语和普通话提供服务。西班牙语与越南语协助由办公室工作人员提供，并非律师。",
    "TEZ Law Firm — Oficina de Pomona representa a personas, familias, inversionistas y empresas en los asuntos que esta oficina puede atender. Los abogados ejercen en inglés y mandarín. Asistencia en español y vietnamita proporcionada por personal de la oficina (no por un abogado); vietnamita con cita previa.",
  ),
  helpTitle: L("How we can help", "我们如何协助您", "Cómo podemos ayudarle"),
  helpIntro: L(
    "The office takes only matters it can handle.",
    "本办公室仅受理其可以处理的案件。",
    "La oficina solo acepta los asuntos que puede atender.",
  ),
  communitiesTitle: L("Communities we serve", "我们服务的社区", "Comunidades a las que servimos"),
  whyTitle: L("Why clients choose TEZ Law Firm", "客户为何选择章诚律师事务所", "Por qué los clientes eligen TEZ Law Firm"),
  processTitle: L(
    "From first message to written agreement",
    "从第一次联系到签署书面协议",
    "Del primer mensaje al acuerdo por escrito",
  ),
  newsTitle: L("Latest policy updates and news", "最新政策与新闻", "Últimas actualizaciones de política y noticias"),
  newsNote: L(
    "Summaries link to the full articles on the TEZ Law Firm main site.",
    "摘要链接至章诚律师事务所主站原文。",
    "Los resúmenes enlazan a los artículos completos en el sitio principal de TEZ Law Firm.",
  ),
  officeTitle: L("Pomona office and map", "Pomona 办公室与地图", "Oficina de Pomona y mapa"),
  stats: {
    offices: L("1 Pomona hub · 5 sister offices", "1 处 Pomona 办公室 · 5 处其他办公室", "1 sede en Pomona · 5 oficinas hermanas"),
    practices: L("Practice groups", "业务组", "Grupos de práctica"),
    courts: L("4 federal districts", "4 个联邦地区法院", "4 distritos federales"),
    courtsDetail: L(
      "C.D., S.D., N.D. Cal.; D. Ariz.; plus the Fifth and Ninth Circuits",
      "加州中区、南区、北区；亚利桑那区；以及第五与第九巡回上诉法院",
      "Distritos Central, Sur y Norte de California; Distrito de Arizona; y los Circuitos Quinto y Noveno",
    ),
    languages: L("2 + 2 languages", "2 + 2 种语言", "2 + 2 idiomas"),
    languagesDetail: L(
      "English and Mandarin; staff Spanish and Vietnamese (not an attorney)",
      "英语和普通话；工作人员西班牙语与越南语（非律师）",
      "Inglés y mandarín; español y vietnamita del personal (no de un abogado)",
    ),
  },
};

export const communities = [
  {
    title: L(
      "Chinese-speaking families in Pomona and the East San Gabriel Valley",
      "Pomona 及东圣盖博谷的华语家庭",
      "Familias de habla china en Pomona y el este del Valle de San Gabriel",
    ),
    body: L(
      "Family immigration, estate planning, and home purchases, explained in Mandarin.",
      "家庭移民、遗产规划与购房事务，可用普通话说明。",
      "Inmigración familiar, planificación patrimonial y compra de vivienda, explicadas en mandarín.",
    ),
  },
  {
    title: L("Immigrant families across the country", "全美各地的移民家庭", "Familias inmigrantes en todo el país"),
    body: L(
      "Removal defense, asylum, bond hearings, and federal habeas and mandamus actions.",
      "递解出境抗辩、庇护、保释听证，以及联邦人身保护令与强制令诉讼。",
      "Defensa contra la deportación, asilo, audiencias de fianza y acciones federales de hábeas corpus y mandamus.",
    ),
  },
  {
    title: L("Business owners and investors", "企业主与投资人", "Empresarios e inversionistas"),
    body: L(
      "EB-5 and business visas, company formation, contracts, and business disputes.",
      "EB-5 与商业签证、公司设立、合同及商业纠纷。",
      "EB-5 y visas de negocios, constitución de empresas, contratos y disputas comerciales.",
    ),
  },
  {
    title: L("Property owners and landlords", "业主与房东", "Propietarios y arrendadores"),
    body: L(
      "Purchases, leases, construction contracts, title disputes, and evictions in Southern California.",
      "南加州房产买卖、租约、工程合同、产权纠纷及驱逐案件。",
      "Compras, arrendamientos, contratos de construcción, disputas de títulos y desalojos en el sur de California.",
    ),
  },
  {
    title: L("Growing and public companies", "成长型及上市公司", "Empresas en crecimiento y empresas públicas"),
    body: L(
      "OTC reporting compliance and Nasdaq uplisting support, with deal-team coordination.",
      "OTC 信息披露合规及纳斯达克转板支持，并与交易团队协作。",
      "Cumplimiento de informes OTC y apoyo para pasar a Nasdaq, con coordinación del equipo de la operación.",
    ),
  },
  {
    title: L("Creators and brands", "创作者与品牌", "Creadores y marcas"),
    body: L(
      "Trademarks, copyrights, and licensing to protect the names and work a business is built on.",
      "商标、版权及授权，保护企业赖以发展的名称与作品。",
      "Marcas, derechos de autor y licencias para proteger los nombres y las obras sobre los que se construye un negocio.",
    ),
  },
];

export const whyItems = [
  {
    title: L("EB-5 from both sides", "熟悉 EB-5 的两端", "EB-5 desde ambos lados"),
    body: L(
      "The managing attorney developed hotel projects financed in part through an EB-5 regional center, and the firm represents investors and regional-center projects. Those hotel projects were his own ventures, not client matters.",
      "主管律师曾开发部分通过 EB-5 区域中心融资的酒店项目，事务所代理投资人及区域中心项目。那些酒店项目是其本人事业，并非客户案件。",
      "El abogado a cargo desarrolló proyectos hoteleros financiados en parte mediante un centro regional EB-5, y la firma representa a inversionistas y a proyectos de centros regionales. Esos proyectos hoteleros fueron emprendimientos propios, no asuntos de clientes.",
    ),
  },
  {
    title: L("Business and property fluency", "熟悉商业与房地产", "Conocimiento de negocios y bienes raíces"),
    body: L(
      "Before law, the managing attorney ran hotels, ran a galvanized wire business spanning China and the United States, developed real estate, and founded a mortgage lender.",
      "执业前，主管律师曾经营酒店、经营跨越中美的镀锌线材业务、开发房地产，并创办房贷公司。",
      "Antes de ejercer, el abogado a cargo administró hoteles, operó un negocio de alambre galvanizado entre China y Estados Unidos, desarrolló bienes raíces y fundó una prestamista hipotecaria.",
    ),
  },
  {
    title: L("Federal court capability", "联邦法院诉讼能力", "Capacidad en tribunales federales"),
    body: L(
      "Mandamus, APA, and habeas actions in the U.S. District Courts, and appeals to the Fifth and Ninth Circuits, alongside agency and Immigration Court work.",
      "在美国联邦地区法院提起强制令、行政程序法及人身保护令诉讼，并可上诉至第五与第九巡回法院，同时办理行政机关与移民法庭事务。",
      "Acciones de mandamus, de la APA y de hábeas corpus en tribunales federales de distrito, y apelaciones ante los Circuitos Quinto y Noveno, junto con trabajo ante agencias y el tribunal de inmigración.",
    ),
  },
  {
    title: L("Technology-enabled service", "科技辅助的服务", "Servicio apoyado por tecnología"),
    body: L(
      "Zara, the firm’s automated digital assistant, can take messages. Zara is not a lawyer and does not give legal advice.",
      "事务所自动数字助理 Zara 可以接收留言。Zara 不是律师，也不提供法律意见。",
      "Zara, el asistente digital automatizado de la firma, puede recibir mensajes. Zara no es abogado y no da asesoría legal.",
    ),
  },
  {
    title: L("Bilingual, bicultural counsel", "双语及跨文化的法律服务", "Asesoría bilingüe e intercultural"),
    body: L(
      "Advice in English or Mandarin, and written explanations of filings in Simplified Chinese.",
      "以英语或普通话提供咨询，并以简体中文书面解释各项申请文件。",
      "Consultas en inglés o mandarín, y explicaciones escritas de las presentaciones en chino simplificado. El personal de la oficina, que no es abogado, puede ayudar en español.",
    ),
  },
];

export const processSteps = [
  {
    n: "01",
    title: L("Reach out", "联系我们", "Contáctenos"),
    body: L(
      "Email, WeChat, Telegram, or Messenger. Pomona phone: To be added.",
      "可通过邮件、微信、Telegram 或 Messenger 联系。Pomona 电话：待添加。",
      "Correo, WeChat, Telegram o Messenger. Teléfono de Pomona: Por agregar.",
    ),
  },
  {
    n: "02",
    title: L("Consultation", "咨询", "Consulta"),
    body: L(
      "Bring notices, court papers, contracts, leases, and IDs. Consultations are $500 per hour, by appointment.",
      "请携带通知、法院文件、合同、租约及身份证件。咨询费每小时 500 美元，须提前预约。",
      "Traiga notificaciones, documentos judiciales, contratos, arrendamientos e identificaciones. Las consultas cuestan 500 dólares por hora, con cita previa.",
    ),
  },
  {
    n: "03",
    title: L("Written agreement", "书面协议", "Acuerdo por escrito"),
    body: L(
      "If the firm takes the matter, scope and fees are agreed in writing first.",
      "如事务所承接该事项，先以书面形式约定服务范围及费用。",
      "Si la firma acepta el asunto, primero se acuerdan por escrito el alcance y los honorarios.",
    ),
  },
  {
    n: "04",
    title: L("The work", "办理事务", "El trabajo"),
    body: L(
      "You receive updates in your language through the channel you chose.",
      "通过您选择的渠道，以您的语言向您更新进展。",
      "Usted recibe actualizaciones en su idioma por el canal que eligió.",
    ),
  },
];

export function tx(locale: Locale, value: Localized): string {
  return value[locale];
}

export function pick(locale: Locale, en: string, zh: string, es: string): string {
  if (locale === "zh") return zh;
  if (locale === "es") return es;
  return en;
}
