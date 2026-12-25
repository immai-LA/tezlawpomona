import { JsonLd } from "@/components/JsonLd";
import { type Locale } from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";

const overview = {
  en: "U.S. immigration law decides who can visit, work, live, or become a citizen. USCIS decides most applications inside the United States. The Department of State handles visas abroad. Immigration courts (EOIR) decide removal cases. ICE and CBP handle arrests, detention, and the border. Family, humanitarian, removal, business, citizenship, and federal-court matters often connect, so one filing can affect another.",
  zh: "美国移民法决定谁可以访问、工作、居住或成为公民。USCIS 审理美国境内大多数申请。国务院处理境外签证。移民法庭（EOIR）审理递解案件。ICE 与 CBP 负责逮捕、羁押与边境。亲属、人道保护、递解、商业、入籍与联邦法院事务常常相互关联，一项申请可能影响另一项。",
  es: "La ley de inmigración de EE. UU. decide quién puede visitar, trabajar, vivir o convertirse en ciudadano. USCIS decide la mayoría de las solicitudes dentro de Estados Unidos. El Departamento de Estado tramita las visas en el extranjero. Los tribunales de inmigración (EOIR) deciden los casos de deportación. ICE y CBP se ocupan de arrestos, detención y la frontera. Los asuntos familiares, humanitarios, de deportación, de negocios, de ciudadanía y de tribunales federales suelen estar conectados, de modo que una presentación puede afectar a otra.",
};

const areas = [
  {
    title: { en: "Family-based", zh: "亲属移民", es: "Por familia" },
    items: {
      en: ["Petitions for spouses, children, parents, and siblings", "Adjustment of status and consular processing", "Waivers"],
      zh: ["配偶、子女、父母及兄弟姐妹申请", "身份调整与领事程序", "豁免"],
      es: ["Peticiones para cónyuges, hijos, padres y hermanos", "Ajuste de estatus y trámite consular", "Perdones"],
    },
  },
  {
    title: { en: "Removal defense", zh: "递解出境抗辩", es: "Defensa contra la deportación" },
    items: {
      en: ["Immigration Court representation", "Bond redetermination", "Merits hearings", "Appeals to the BIA"],
      zh: ["移民法庭代理", "保释复议", "实体听证", "向 BIA 上诉"],
      es: ["Representación en el tribunal de inmigración", "Revisión de fianza", "Audiencias de fondo", "Apelaciones ante la BIA"],
    },
  },
  {
    title: { en: "Humanitarian", zh: "人道保护", es: "Humanitario" },
    items: {
      en: ["Asylum, affirmative and defensive", "Special Immigrant Juvenile Status", "Related guardianship matters"],
      zh: ["主动与防御性庇护", "特殊移民青少年身份", "相关监护事项"],
      es: ["Asilo afirmativo y defensivo", "Estatus Especial de Inmigrante Juvenil", "Asuntos de tutela relacionados"],
    },
  },
  {
    title: { en: "Federal litigation", zh: "联邦诉讼", es: "Litigio federal" },
    items: {
      en: ["Mandamus and APA actions for delayed cases", "Habeas corpus petitions", "Petitions for review in the Fifth and Ninth Circuits"],
      zh: ["针对拖延案件的强制令与 APA 诉讼", "人身保护令申请", "第五与第九巡回法院复审申请"],
      es: ["Acciones de mandamus y de la APA por casos retrasados", "Peticiones de hábeas corpus", "Peticiones de revisión en los Circuitos Quinto y Noveno"],
    },
  },
  {
    title: { en: "Business and investor", zh: "商业与投资移民", es: "Negocios e inversionistas" },
    items: {
      en: ["EB-5 petitions and RFE responses", "H-1B, L-1, EB-1/2/3", "E-1, E-2, and B-1"],
      zh: ["EB-5 申请及补件回复", "H-1B、L-1、EB-1/2/3", "E-1、E-2 及 B-1"],
      es: ["Peticiones EB-5 y respuestas a solicitudes de evidencia", "H-1B, L-1, EB-1/2/3", "E-1, E-2 y B-1"],
    },
  },
];

const steps = [
  { n: "01", title: { en: "Review your full history", zh: "审阅完整经历", es: "Revisar su historial completo" }, body: { en: "Entries, status history, family ties, arrests, and past applications. Timing: initial consultation.", zh: "出入境、身份历史、家庭关系、逮捕记录与过往申请。时间：初次咨询。", es: "Entradas, historial de estatus, vínculos familiares, arrestos y solicitudes anteriores. Momento: consulta inicial." } },
  { n: "02", title: { en: "Choose the right path", zh: "选择合适路径", es: "Elegir el camino adecuado" }, body: { en: "Compare family, employment, humanitarian, or court-based options and the risks of each.", zh: "比较亲属、职业、人道或法庭途径及其风险。", es: "Comparar opciones familiares, laborales, humanitarias o judiciales y los riesgos de cada una." } },
  { n: "03", title: { en: "Gather evidence", zh: "收集证据", es: "Reunir pruebas" }, body: { en: "Identity, relationship, financial, and status records, with certified English translations. Often 2–8 weeks.", zh: "身份、关系、财务与身份记录，外文文件需认证英译。通常 2–8 周。", es: "Registros de identidad, parentesco, finanzas y estatus, con traducciones certificadas al inglés. A menudo 2–8 semanas." } },
  { n: "04", title: { en: "File with the right agency", zh: "向正确机关递交", es: "Presentar ante la agencia correcta" }, body: { en: "USCIS, the National Visa Center, immigration court, or federal court, depending on the path.", zh: "视路径向 USCIS、国家签证中心、移民法庭或联邦法院递交。", es: "USCIS, el Centro Nacional de Visas, el tribunal de inmigración o un tribunal federal, según el camino." } },
  { n: "05", title: { en: "Biometrics, interview, or hearing", zh: "生物识别、面谈或听证", es: "Biométricos, entrevista o audiencia" }, body: { en: "Most cases include fingerprints and an interview or hearing. Prepare with counsel beforehand.", zh: "多数案件包括指纹及面谈或听证。请事先与律师准备。", es: "La mayoría de los casos incluyen huellas y una entrevista o audiencia. Prepárese antes con un abogado." } },
  { n: "06", title: { en: "Decision and next steps", zh: "决定与后续步骤", es: "Decisión y siguientes pasos" }, body: { en: "Removing conditions, renewing documents, appealing a denial, or applying for citizenship later.", zh: "解除条件、更新证件、对拒绝提出上诉，或日后申请入籍。", es: "Quitar condiciones, renovar documentos, apelar una denegación o solicitar la ciudadanía más adelante." } },
];

const documents = {
  en: [
    "Passports (current and old) and any U.S. visas",
    "I-94 arrival/departure records and entry stamps",
    "Birth certificates and marriage or divorce records",
    "All prior immigration applications, notices, and approvals",
    "Any Notice to Appear, court notices, or immigration judge orders",
    "Police and court records for any arrest, even if dismissed",
    "Tax returns and proof of income",
    "Proof of where you have lived and worked in the U.S.",
    "Certified English translations of foreign documents",
  ],
  zh: [
    "护照（现用与旧护照）及任何美国签证",
    "I-94 出入境记录与入境章",
    "出生证明及结婚或离婚记录",
    "所有过往移民申请、通知与批准",
    "任何出庭通知、法院通知或移民法官命令",
    "任何逮捕的警察与法院记录，即使已撤销",
    "报税表与收入证明",
    "在美国居住与工作地点的证明",
    "外文文件的认证英译",
  ],
  es: [
    "Pasaportes (actuales y anteriores) y cualquier visa de EE. UU.",
    "Registros I-94 de llegada y salida y sellos de entrada",
    "Actas de nacimiento y registros de matrimonio o divorcio",
    "Todas las solicitudes, notificaciones y aprobaciones migratorias anteriores",
    "Cualquier Notificación de Comparecencia, aviso judicial u orden de un juez de inmigración",
    "Registros policiales y judiciales de cualquier arresto, aunque se haya desestimado",
    "Declaraciones de impuestos y prueba de ingresos",
    "Prueba de dónde ha vivido y trabajado en EE. UU.",
    "Traducciones certificadas al inglés de documentos extranjeros",
  ],
};

const problems = {
  en: [
    "Filing without checking past problems, such as an old removal order or unlawful presence.",
    "Traveling while an application is pending without the right travel permission.",
    "Missing a court date, which can lead to a removal order in absentia.",
    "Missing short deadlines. Many BIA appeals have had a 30-day window; confirm the deadline that applies to your decision date.",
    "Relying on notarios or unlicensed consultants, who cannot give legal advice or appear in immigration court.",
    "Using outdated fees or old form editions, which can cause rejection.",
  ],
  zh: [
    "未核查过往问题即递交申请，例如旧的递解令或非法居留。",
    "申请审理期间未取得适当旅行许可即出境。",
    "错过开庭日期，可能导致缺席递解令。",
    "错过短期限。许多 BIA 上诉曾为 30 天；请按您的决定日期确认适用期限。",
    "依赖公证顾问或无执照顾问，他们不能提供法律意见或出庭。",
    "使用过时费用或旧版表格，可能导致被拒收。",
  ],
  es: [
    "Presentar sin revisar problemas anteriores, como una orden de deportación antigua o presencia ilegal.",
    "Viajar mientras una solicitud está pendiente sin el permiso de viaje correcto.",
    "Faltar a una cita judicial, lo que puede llevar a una orden de deportación en ausencia.",
    "Perder plazos cortos. Muchas apelaciones ante la BIA han tenido una ventana de 30 días; confirme el plazo que aplica a la fecha de su decisión.",
    "Confiar en notarios o consultores sin licencia, que no pueden dar asesoría legal ni comparecer en el tribunal de inmigración.",
    "Usar tarifas desactualizadas o ediciones antiguas de formularios, lo que puede causar un rechazo.",
  ],
};

const policy = [
  {
    date: { en: "As of Sep 2026", zh: "截至 2026 年 9 月", es: "A septiembre de 2026" },
    body: {
      en: "A presidential proclamation effective January 1, 2026 fully or partly suspends visas for nationals of 39 countries and removed an earlier exception for certain relatives of U.S. citizens. The main-site immigration page states that China is not on the list.",
      zh: "一项自 2026 年 1 月 1 日起生效的总统公告对 39 个国家的国民全部或部分暂停签证，并取消了此前对美国公民某些亲属的例外。主站移民页写明中国不在名单上。",
      es: "Una proclamación presidencial vigente desde el 1 de enero de 2026 suspende total o parcialmente las visas de nacionales de 39 países y eliminó una excepción anterior para ciertos familiares de ciudadanos de EE. UU. La página de inmigración del sitio principal indica que China no está en la lista.",
    },
  },
  {
    date: { en: "As of Sep 2026", zh: "截至 2026 年 9 月", es: "A septiembre de 2026" },
    body: {
      en: "A DHS public charge rule took effect September 18, 2026 for green card applications filed on or after that date, replacing the 2022 rule with a broader totality-of-the-circumstances review.",
      zh: "国土安全部公共负担规则于 2026 年 9 月 18 日生效，适用于当日或之后递交的绿卡申请，并以更宽的整体情况审查取代 2022 年规则。",
      es: "Una regla de carga pública del DHS entró en vigor el 18 de septiembre de 2026 para solicitudes de tarjeta de residencia presentadas en esa fecha o después, y sustituyó la regla de 2022 por una revisión más amplia de la totalidad de las circunstancias.",
    },
  },
  {
    date: { en: "As of Feb 2026", zh: "截至 2026 年 2 月", es: "A febrero de 2026" },
    body: {
      en: "Fees created by the 2025 budget law (H.R. 1) apply to asylum, certain work permits, and many immigration-court filings, with inflation increases starting in 2026.",
      zh: "2025 年预算法案（H.R. 1）设立的费用适用于庇护、部分工作许可及许多移民法庭申请，并自 2026 年起按通胀调整。",
      es: "Las tarifas creadas por la ley presupuestaria de 2025 (H.R. 1) se aplican al asilo, a ciertos permisos de trabajo y a muchas presentaciones ante el tribunal de inmigración, con aumentos por inflación a partir de 2026.",
    },
  },
];

const faqs = [
  {
    q: { en: "Which government office will handle my case?", zh: "哪个政府部门会处理我的案件？", es: "¿Qué oficina del gobierno tramitará mi caso?" },
    a: { en: "USCIS handles most applications filed inside the U.S. The State Department handles visas abroad. Immigration courts handle removal cases. Federal courts handle mandamus, habeas, and appeals from the BIA.", zh: "USCIS 处理美国境内大多数申请。国务院处理境外签证。移民法庭处理递解案件。联邦法院处理强制令、人身保护令及对 BIA 的上诉。", es: "USCIS tramita la mayoría de las solicitudes presentadas dentro de EE. UU. El Departamento de Estado tramita las visas en el extranjero. Los tribunales de inmigración tramitan los casos de deportación. Los tribunales federales tramitan mandamus, hábeas corpus y apelaciones de la BIA." },
  },
  {
    q: { en: "Can I get a green card if I am already in immigration court?", zh: "已在移民法庭，还能申请绿卡吗？", es: "¿Puedo obtener una tarjeta de residencia si ya estoy en el tribunal de inmigración?" },
    a: { en: "Sometimes. A judge can grant adjustment of status if you qualify, for example through a U.S. citizen spouse. Other relief may also be possible. Each depends on your history.", zh: "有时可以。如符合条件，例如通过美国公民配偶，法官可批准身份调整。也可能有其他救济。均取决于个人经历。", es: "A veces. Un juez puede conceder el ajuste de estatus si usted califica, por ejemplo mediante un cónyuge ciudadano de EE. UU. También puede haber otro alivio. Cada uno depende de su historial." },
  },
  {
    q: { en: "My case has been pending for a very long time. What can I do?", zh: "案件拖延很久，可以怎么办？", es: "Mi caso lleva mucho tiempo pendiente. ¿Qué puedo hacer?" },
    a: { en: "Check USCIS processing times and send an inquiry. If the delay is well beyond normal, a mandamus or APA lawsuit may ask a judge to order a decision. The lawsuit cannot force an approval.", zh: "先查看 USCIS 审理时间并提交查询。如拖延明显超出正常范围，强制令或 APA 诉讼可请求法官命令作出决定。诉讼不能强制批准。", es: "Revise los tiempos de trámite de USCIS y envíe una consulta. Si el retraso supera con claridad lo normal, una demanda de mandamus o de la APA puede pedir a un juez que ordene una decisión. La demanda no puede forzar una aprobación." },
  },
  {
    q: { en: "A family member was detained by ICE. What should we do first?", zh: "家人被 ICE 羁押，首先应做什么？", es: "Un familiar fue detenido por ICE. ¿Qué debemos hacer primero?" },
    a: { en: "Find the person with the ICE Online Detainee Locator. Collect the A-number, passport, and immigration papers. An attorney can review bond or a habeas petition.", zh: "用 ICE 在线被羁押人查询系统查找下落。收集 A 号码、护照与移民文件。律师可评估保释或人身保护令。", es: "Busque a la persona con el localizador en línea de detenidos de ICE. Reúna el número A, el pasaporte y los documentos de inmigración. Un abogado puede revisar la fianza o una petición de hábeas corpus." },
  },
  {
    q: { en: "Is it safe to travel while my application is pending?", zh: "申请审理期间出行是否安全？", es: "¿Es seguro viajar mientras mi solicitud está pendiente?" },
    a: { en: "It depends. Leaving while adjustment of status is pending usually abandons it without advance parole. Recent policy changes can also affect travel after unlawful presence. Ask before you book.", zh: "视情况而定。身份调整审理期间离境，如无提前假释通常视为放弃申请。近期政策变化也可能影响曾有非法居留者的出行。订票前请先询问。", es: "Depende. Salir mientras el ajuste de estatus está pendiente por lo general lo abandona si no hay parole anticipado. Los cambios recientes de política también pueden afectar el viaje después de presencia ilegal. Pregunte antes de reservar." },
  },
  {
    q: { en: "Do I need a lawyer, or can a notario help me?", zh: "我需要律师，还是公证顾问可以帮忙？", es: "¿Necesito un abogado, o puede ayudarme un notario?" },
    a: { en: "In California, notarios and immigration consultants cannot give legal advice or represent you in immigration court. Only licensed attorneys and accredited representatives can do that.", zh: "在加州，公证顾问与移民顾问不能提供法律意见或在移民法庭代理。只有执业律师与认可代表可以这样做。", es: "En California, los notarios y los consultores de inmigración no pueden dar asesoría legal ni representarle en el tribunal de inmigración. Solo los abogados con licencia y los representantes acreditados pueden hacerlo." },
  },
];

const sources = [
  "USCIS: Working in the United States / Green Card overview",
  "8 U.S.C. § 1229a — Removal proceedings (INA § 240)",
  "8 U.S.C. § 1158 — Asylum (INA § 208)",
  "8 U.S.C. § 1427 — Requirements of naturalization (INA § 316)",
  "5 U.S.C. § 706 — Scope of review (APA)",
  "28 U.S.C. § 1361 — Mandamus",
  "28 U.S.C. § 2241 — Habeas corpus",
  "U.S. Department of State visa proclamation materials",
  "Federal Register public-charge and fee notices",
  "EOIR forms and fees",
  "ICE Online Detainee Locator System",
];

export function ImmigrationView({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q[locale],
            acceptedAnswer: { "@type": "Answer", text: item.a[locale] },
          })),
        }}
      />
      <p className="text-xs uppercase tracking-[0.2em] text-amber">
        {pick(locale, "Immigration and nationality", "移民与国籍", "Inmigración y nacionalidad")}
      </p>
      <h1 className="mt-3 font-serif text-4xl text-navy">
        {pick(
          locale,
          "Family immigration, removal defense, humanitarian protection, and federal litigation",
          "家庭移民、递解抗辩、人道保护与联邦诉讼",
          "Inmigración familiar, defensa contra la deportación, protección humanitaria y litigio federal",
        )}
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{overview[locale]}</p>
      <p className="mt-3 text-sm text-muted">
        {pick(
          locale,
          "Attorneys explain each step in English or Mandarin. Spanish help comes from office staff, not an attorney.",
          "律师以英语或普通话说明步骤。西班牙语协助由办公室工作人员提供，并非律师。",
          "Los abogados explican cada paso en inglés o mandarín. Asistencia en español y vietnamita proporcionada por personal de la oficina (no por un abogado); vietnamita con cita previa.",
        )}
      </p>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "How we help", "我们如何协助", "Cómo ayudamos")}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {areas.map((area) => (
          <article key={area.title.en} className="rounded-sm border border-line bg-white p-5">
            <h3 className="font-serif text-xl text-navy">{area.title[locale]}</h3>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              {area.items[locale].map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "How the process works", "办理流程", "Cómo funciona el proceso")}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <article key={step.n} className="rounded-sm border border-line bg-white p-5">
            <p className="text-sm tracking-[0.2em] text-amber">{step.n}</p>
            <h3 className="mt-2 font-serif text-xl text-navy">{step.title[locale]}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{step.body[locale]}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <ListCard
          title={pick(locale, "Documents to gather", "建议准备的文件", "Documentos que conviene reunir")}
          items={documents[locale]}
        />
        <ListCard
          title={pick(locale, "Common problems to avoid", "应避免的常见问题", "Problemas comunes que conviene evitar")}
          items={problems[locale]}
        />
      </div>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "What has changed lately", "近期变化", "Qué ha cambiado recientemente")}
      </h2>
      <p className="mt-2 text-sm text-muted">{tx(locale, ui.common.generalInfo)}</p>
      <div className="mt-6 space-y-4">
        {policy.map((item) => (
          <article key={item.body.en} className="rounded-sm border border-line bg-white p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-amber">{item.date[locale]}</p>
            <p className="mt-2 text-sm leading-7 text-slate">{item.body[locale]}</p>
          </article>
        ))}
      </div>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "Immigration FAQ", "移民常见问题", "Preguntas frecuentes de inmigración")}
      </h2>
      <div className="mt-6 space-y-3">
        {faqs.map((item) => (
          <details key={item.q.en} className="rounded-sm border border-line bg-white p-4">
            <summary className="cursor-pointer font-medium text-navy">{item.q[locale]}</summary>
            <p className="mt-2 text-sm leading-7 text-muted">{item.a[locale]}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-12 font-serif text-2xl text-navy">
        {pick(locale, "Official sources and further reading", "官方来源与延伸阅读", "Fuentes oficiales y lecturas adicionales")}
      </h2>
      <ul className="mt-4 space-y-1 text-sm text-muted">
        {sources.map((source) => (
          <li key={source}>· {source}</li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-muted">
        {pick(
          locale,
          "Information follows the main-site immigration page current as of September 2026. General information only, not legal advice.",
          "信息截至 2026 年 9 月主站移民页所述时间。仅供一般参考，不构成法律意见。",
          "La información sigue la página de inmigración del sitio principal vigente a septiembre de 2026. Solo información general, no asesoría legal.",
        )}
      </p>
    </div>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-sm border border-line bg-white p-5">
      <h2 className="font-serif text-2xl text-navy">{title}</h2>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item}>· {item}</li>
        ))}
      </ul>
    </article>
  );
}
