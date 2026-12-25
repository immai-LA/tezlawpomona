import type { FaqGroup } from "@/config/siteConfig";

const L = (en: string, zh: string, es: string) => ({ en, zh, es });

export const faqGroups: FaqGroup[] = [
  {
    id: "pomona",
    title: L("Working with the Pomona Office", "与 Pomona 办公室合作", "Cómo trabajar con la oficina de Pomona"),
    items: [
      {
        id: "where",
        question: L(
          "Where is the Pomona office, and when is it open?",
          "Pomona 办公室在哪里？何时办公？", "¿Dónde está la oficina de Pomona y cuándo abre?",
        ),
        answer: L(
          "The Pomona office is at 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Hours are Monday – Friday, 9:00 AM – 5:00 PM. Saturday – Sunday: Closed. Visits are by appointment; please confirm before you come.",
          "Pomona 办公室地址为 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766。办公时间为周一至周五 9:00–17:00；周六、周日休息。来访请提前预约并确认。", "La oficina de Pomona está en 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. El horario es de lunes a viernes, 9:00 a. m. – 5:00 p. m. Sábado y domingo: Cerrado. Las visitas son con cita previa; confirme antes de venir.",
        ),
      },
      {
        id: "phone",
        question: L(
          "What is the Pomona office phone number?",
          "Pomona 办公室的电话是多少？", "¿Cuál es el teléfono de la oficina de Pomona?",
        ),
        answer: L(
          "The Pomona office phone number is to be added and will be posted here once the firm confirms it. Until then, email jj@tezlawfirm.com or info@tezlawfirm.com, copy the WeChat ID gh_03f700f08037, or message Telegram or Messenger.",
          "Pomona 办公室电话待添加，事务所确认后会在本页更新。在此之前，请发送邮件至 jj@tezlawfirm.com 或 info@tezlawfirm.com，或复制微信公众号 gh_03f700f08037，也可通过 Telegram 或 Messenger 留言。",
          "El teléfono de la oficina de Pomona está por agregar y se publicará aquí cuando la firma lo confirme. Mientras tanto, escriba a jj@tezlawfirm.com o info@tezlawfirm.com, copie el ID de WeChat gh_03f700f08037, o envíe un mensaje por Telegram o Messenger.",
        ),
      },
      {
        id: "consult-fee",
        question: L(
          "How much is a consultation?",
          "咨询如何收费？", "¿Cuánto cuesta una consulta?",
        ),
        answer: L(
          "Consultations are $500 per hour, credited toward the fee if you hire the firm for that matter. They are by appointment, in person, by phone, or by video (Zoom or WeChat video).",
          "咨询费为每小时 500 美元；如您就该事项委托本所，咨询费可抵扣律师费。请提前预约，可面谈、电话或视频（Zoom 或微信视频）。", "Las consultas cuestan 500 dólares por hora y se acreditan a los honorarios si contrata a la firma para ese asunto. Son con cita previa, en persona, por teléfono o por video (Zoom o video de WeChat).",
        ),
      },
      {
        id: "video",
        question: L(
          "Can I meet by video or phone instead of coming in?",
          "可以视频或电话会谈，而不必到办公室吗？", "¿Puedo reunirme por video o teléfono en lugar de ir a la oficina?",
        ),
        answer: L(
          "Yes. Consultations can be held by video (Zoom or WeChat video), by phone, or in person by appointment. Tell the office which you prefer when you write.",
          "可以。咨询可按预约以视频（Zoom 或微信视频）、电话或面谈方式进行。来信时请告知您希望的方式。", "Sí. Las consultas pueden ser por video (Zoom o video de WeChat), por teléfono o en persona, con cita previa. Indique su preferencia cuando escriba.",
        ),
      },
      {
        id: "languages",
        question: L("What languages do you speak?", "你们使用哪些语言？", "¿Qué idiomas hablan?"),
        answer: L(
          "Attorneys work in English and Mandarin (普通话). Spanish help comes from office staff, not an attorney. Vietnamese help also comes from office staff, not an attorney, and is available by appointment.",
          "律师以英语和普通话提供服务。西班牙语协助由办公室工作人员提供，并非律师。越南语协助同样由办公室工作人员提供，并非律师，且需提前预约。", "Los abogados ejercen en inglés y mandarín (普通话). Asistencia en español y vietnamita proporcionada por personal de la oficina (no por un abogado); vietnamita con cita previa.",
        ),
      },
      {
        id: "zara",
        question: L("Is Zara a lawyer?", "Zara 是律师吗？", "¿Zara es abogado?"),
        answer: L(
          "No. Zara is an automated digital assistant, not a lawyer, and does not give legal advice. Zara can answer routine questions and pass a message to the firm. A Tez Law P.C. attorney handles every matter the firm accepts.",
          "不是。Zara 是自动数字助理，不是律师，也不提供法律意见。Zara 可以回答日常问题并将留言转给事务所。事务所承接的每件事务均由 Tez Law P.C. 律师办理。", "No. Zara es un asistente digital automatizado, no es abogado y no da asesoría legal. Zara puede responder preguntas de rutina y pasar un mensaje a la firma. Un abogado de Tez Law P.C. atiende cada asunto que la firma acepta.",
        ),
      },
      {
        id: "bring",
        question: L(
          "What should I bring to a consultation?",
          "咨询时应携带哪些材料？", "¿Qué debo llevar a una consulta?",
        ),
        answer: L(
          "Bring letters, notices, or court papers with their envelopes; contracts, leases, or title documents; passports and IDs; and, for immigration matters, visas, I-94 records, and any USCIS or immigration-court papers. Copies or phone photos are fine. Also bring a short timeline of what happened.",
          "请携带信件、通知或法院文件及其信封；合同、租约或产权文件；护照与身份证件；如属移民事项，请一并携带签证、I-94 记录以及任何 USCIS 或移民法庭文件。复印件或手机照片即可。另请准备简要时间线。", "Traiga cartas, notificaciones o documentos judiciales con sus sobres; contratos, arrendamientos o documentos de título; pasaportes e identificaciones; y, en asuntos de inmigración, visas, registros I-94 y cualquier documento de USCIS o del tribunal de inmigración. Bastan copias o fotos del teléfono. Traiga también una cronología breve de lo ocurrido.",
        ),
      },
      {
        id: "outside-ca",
        question: L(
          "Does the firm take cases outside California?",
          "事务所是否受理加州以外的案件？", "¿La firma acepta casos fuera de California?",
        ),
        answer: L(
          "Immigration law is federal, so immigration matters can be handled for clients anywhere in the United States. Other matters are handled under California law. Pomona office intake is limited to matters this office can take.",
          "移民法属于联邦法，因此可为全美客户办理移民事务。其他事项按加州法律办理。Pomona 办公室仅受理本办公室可以处理的案件。", "La ley de inmigración es federal, así que los asuntos de inmigración pueden atenderse para clientes en cualquier lugar de Estados Unidos. Los demás asuntos se manejan según la ley de California. La admisión de la oficina de Pomona se limita a los asuntos que esta oficina puede atender.",
        ),
      },
    ],
  },
  {
    id: "immigration",
    title: L("Immigration", "移民", "Inmigración"),
    items: [
      {
        id: "asylum-deadline",
        question: L(
          "Is there a deadline to apply for asylum?",
          "申请庇护有期限吗？", "¿Hay un plazo para solicitar asilo?",
        ),
        answer: L(
          "Yes. Asylum generally must be filed within one year of your last arrival in the United States. Exceptions for changed or extraordinary circumstances are narrow. If you are near or past the deadline, speak with a lawyer promptly.",
          "有。庇护一般须在最近一次抵达美国后一年内提出。情势变更或特殊情况的例外范围很窄。如已接近或超过期限，请尽快咨询律师。", "Sí. El asilo por lo general debe presentarse dentro de un año desde su última llegada a Estados Unidos. Las excepciones por circunstancias cambiadas o extraordinarias son estrechas. Si está cerca o pasó el plazo, hable pronto con un abogado.",
        ),
      },
      {
        id: "withholding",
        question: L(
          "What is the difference between asylum and withholding of removal?",
          "庇护与暂缓递解有何区别？", "¿Cuál es la diferencia entre asilo y suspensión de la deportación?",
        ),
        answer: L(
          "Both can protect someone who fears persecution on a protected ground. Asylum can lead to a green card and can include a spouse and children. Withholding of removal only stops removal to that country; it does not lead to a green card or cover family members, and it requires a higher showing. Withholding has no one-year filing deadline.",
          "两者都可能保护因受保护理由而害怕迫害的人。庇护可能导向绿卡，并可包括配偶与子女。暂缓递解仅阻止被遣返至该国，不能导向绿卡，也不涵盖家庭成员，且证明标准更高。暂缓递解没有一年申请期限。", "Ambos pueden proteger a quien teme persecución por un motivo protegido. El asilo puede llevar a una tarjeta de residencia e incluir al cónyuge y a los hijos. La suspensión de la deportación solo impide la deportación a ese país; no lleva a una tarjeta de residencia ni cubre a familiares, y exige una prueba más alta. La suspensión no tiene el plazo de un año.",
        ),
      },
      {
        id: "ead",
        question: L(
          "Does my work permit stay valid while my renewal is pending?",
          "工作许可在更新审理期间是否仍然有效？", "¿Mi permiso de trabajo sigue vigente mientras se tramita la renovación?",
        ),
        answer: L(
          "Not automatically for most people any more. For renewal applications filed on or after October 30, 2025, USCIS ended the automatic extension that used to keep many work permits (EADs) valid while the renewal was pending. A few categories are still covered by separate rules. File as early as the rules allow and keep your receipt notice.",
          "对大多数人而言，已不再自动有效。对于 2025 年 10 月 30 日或之后递交的更新申请，USCIS 终止了此前使许多工作许可（EAD）在更新审理期间继续有效的自动延期。少数类别仍适用单独规则。请在规则允许的最早时间递交，并保留收据通知。", "Ya no de forma automática para la mayoría de las personas. Para renovaciones presentadas el 30 de octubre de 2025 o después, USCIS terminó la extensión automática que mantenía vigentes muchos permisos de trabajo (EAD) mientras se tramitaba la renovación. Algunas categorías siguen cubiertas por reglas aparte. Presente tan pronto como las reglas lo permitan y conserve el aviso de recibo.",
        ),
      },
      {
        id: "ice-bond",
        question: L(
          "My family member was detained by ICE. Can they get out on bond?",
          "家人被 ICE 羁押，能否保释？", "Un familiar fue detenido por ICE. ¿Puede salir bajo fianza?",
        ),
        answer: L(
          "Sometimes. Who may ask an immigration judge for bond, and who is held without one, has changed several times in 2025 and 2026 and can depend on how and when the person entered the United States. Some people may need to go to federal court with a habeas petition. Find the person’s A-number and detention location, and talk to a lawyer promptly.",
          "有时可以。谁可以向移民法官申请保释、谁被无保释羁押，在 2025 与 2026 年多次变化，并可能取决于入境方式与时间。有些人可能需要向联邦法院提出人身保护令申请。请尽快查明 A 号码与羁押地点，并咨询律师。", "A veces. Quién puede pedir fianza a un juez de inmigración, y quién permanece detenido sin ella, cambió varias veces en 2025 y 2026 y puede depender de cómo y cuándo la persona entró a Estados Unidos. Algunas personas pueden necesitar ir a un tribunal federal con una petición de hábeas corpus. Averigüe el número A y el lugar de detención, y hable pronto con un abogado.",
        ),
      },
      {
        id: "i485-travel",
        question: L(
          "Can I travel abroad while my green card application is pending?",
          "绿卡申请审理期间可以出境吗？", "¿Puedo viajar al extranjero mientras está pendiente mi solicitud de tarjeta de residencia?",
        ),
        answer: L(
          "Only with care. Leaving the United States while an adjustment of status application (Form I-485) is pending usually abandons it unless you first get advance parole. Even with advance parole, travel can carry risks, including unlawful-presence issues after recent policy changes. Speak with a lawyer before you book a trip.",
          "须格外谨慎。身份调整申请（I-485 表）审理期间离境，通常会被视为放弃申请，除非事先取得提前假释。即使持有提前假释，出行仍可能有风险，包括近期政策变化后的非法居留问题。订票前请先咨询律师。", "Solo con cuidado. Salir de Estados Unidos mientras está pendiente un ajuste de estatus (Formulario I-485) por lo general lo abandona, salvo que primero obtenga parole anticipado. Incluso con parole anticipado, el viaje puede tener riesgos, incluidos problemas de presencia ilegal tras cambios recientes de política. Hable con un abogado antes de reservar un viaje.",
        ),
      },
    ],
  },
  {
    id: "estate",
    title: L("Estate planning", "遗产规划", "Planificación patrimonial"),
    items: [
      {
        id: "no-will",
        question: L(
          "What happens if someone dies without a will in California?",
          "在加州未立遗嘱去世会怎样？", "¿Qué ocurre si alguien muere sin testamento en California?",
        ),
        answer: L(
          "California’s intestacy rules decide who inherits. Generally the surviving spouse or registered domestic partner receives the community property, and separate property is shared between the spouse and the children (or, if there are no children, parents or siblings). An estate above the small-estate limits usually has to go through probate.",
          "加州无遗嘱继承规则决定由谁继承。一般而言，在世配偶或注册家庭伴侣取得夫妻共同财产；个人财产由配偶与子女分享（如无子女，则由父母或兄弟姐妹分享）。超过小额遗产限额的遗产通常须经过遗嘱认证。", "Las reglas de sucesión intestada de California deciden quién hereda. Por lo general, el cónyuge sobreviviente o la pareja doméstica registrada recibe los bienes gananciales, y los bienes separados se comparten entre el cónyuge y los hijos (o, si no hay hijos, los padres o hermanos). Un patrimonio por encima de los límites de sucesión menor suele tener que pasar por sucesión judicial.",
        ),
      },
      {
        id: "will-vs-trust",
        question: L(
          "What is the difference between a will and a living trust?",
          "遗嘱与生前信托有何区别？", "¿Cuál es la diferencia entre un testamento y un fideicomiso en vida?",
        ),
        answer: L(
          "A will says who receives your property, but property passing under a will usually has to go through probate, which is public and can take a year or more. A funded living trust holds your property during your life and can pass it to beneficiaries without probate. A will is still useful alongside a trust, for example to name guardians for minor children.",
          "遗嘱指定财产由谁取得，但依遗嘱转移的财产通常须经过遗嘱认证，该程序公开，可能持续一年或更久。已注入资产的生前信托在您生前持有财产，并可在不经遗嘱认证的情况下转移给受益人。遗嘱仍可与信托并用，例如为未成年子女指定监护人。", "Un testamento dice quién recibe sus bienes, pero los bienes que pasan por testamento suelen tener que pasar por sucesión judicial, que es pública y puede tardar un año o más. Un fideicomiso en vida financiado guarda sus bienes durante su vida y puede pasarlos a los beneficiarios sin sucesión judicial. Un testamento sigue siendo útil junto con un fideicomiso, por ejemplo para nombrar tutores de hijos menores.",
        ),
      },
    ],
  },
  {
    id: "landlord",
    title: L("Landlord and tenant", "房东与租客", "Propietarios e inquilinos"),
    items: [
      {
        id: "ud-deadline",
        question: L(
          "I was served with an eviction lawsuit. How long do I have to respond?",
          "我收到了驱逐诉讼，须在多久内答辩？", "Me notificaron una demanda de desalojo. ¿Cuánto tiempo tengo para responder?",
        ),
        answer: L(
          "In California a tenant generally has 10 court days (weekends and court holidays are not counted) after being served with an unlawful detainer lawsuit to file a response. If no response is filed, the landlord can ask for a default judgment. Read the papers right away and get advice.",
          "在加州，租客在收到非法占有（驱逐）诉讼后，一般有 10 个法院工作日（周末与法院假日不计）提出答辩。如未答辩，房东可申请缺席判决。请立即阅读文件并寻求意见。", "En California, un inquilino por lo general tiene 10 días judiciales (no se cuentan fines de semana ni feriados judiciales) después de ser notificado de una demanda de detención ilegal para presentar una respuesta. Si no se presenta respuesta, el propietario puede pedir una sentencia en rebeldía. Lea los documentos de inmediato y busque asesoría.",
        ),
      },
      {
        id: "notice",
        question: L(
          "What notice must a landlord give before filing an eviction?",
          "房东提起驱逐前须发出何种通知？", "¿Qué aviso debe dar un propietario antes de presentar un desalojo?",
        ),
        answer: L(
          "It depends on the reason. For unpaid rent, a 3-day notice to pay or quit (weekends and court holidays are not counted). To end a month-to-month tenancy, usually 30 or 60 days’ notice, or 90 days in some subsidized housing. Many California rentals are also covered by the Tenant Protection Act or a local ordinance. A defective notice can sink the case.",
          "取决于原因。欠租一般须发出三日期限支付或迁离通知（周末与法院假日不计）。终止按月租赁通常须提前 30 或 60 天通知，部分补贴住房为 90 天。许多加州租赁还受《租客保护法》或地方条例约束。通知有瑕疵可能导致案件失败。", "Depende del motivo. Por renta impaga, un aviso de 3 días para pagar o desocupar (no se cuentan fines de semana ni feriados judiciales). Para terminar un arrendamiento mes a mes, por lo general 30 o 60 días de aviso, o 90 días en algunas viviendas subsidiadas. Muchos alquileres de California también están cubiertos por la Ley de Protección al Inquilino o una ordenanza local. Un aviso defectuoso puede hundir el caso.",
        ),
      },
    ],
  },
  {
    id: "injury",
    title: L("Injury", "人身伤害", "Lesiones"),
    items: [
      {
        id: "sol",
        question: L(
          "How long do I have to bring a car accident claim?",
          "车祸索赔的期限是多久？", "¿Cuánto tiempo tengo para presentar un reclamo por accidente de auto?",
        ),
        answer: L(
          "In California, generally two years from the accident for personal injury and three years for property damage. If a city, county, state agency, or other public entity was involved, a written claim usually must be filed within six months. Other deadlines can apply, so do not wait.",
          "在加州，人身伤害一般自事故起两年，财产损失一般为三年。如涉及市、县、州机关或其他公共实体，通常须在六个月内提交书面索赔。还可能适用其他期限，请勿拖延。", "En California, por lo general dos años desde el accidente para lesiones personales y tres años para daños a la propiedad. Si intervino una ciudad, condado, agencia estatal u otra entidad pública, suele haber que presentar un reclamo escrito en seis meses. Pueden aplicar otros plazos, así que no espere.",
        ),
      },
      {
        id: "after-crash",
        question: L(
          "What should I do after a car accident?",
          "发生车祸后应怎么做？", "¿Qué debo hacer después de un accidente de auto?",
        ),
        answer: L(
          "Get medical care first. Then exchange driver, insurance, and vehicle information, take photos, get witnesses’ contact details, report the accident to your insurer, and keep medical records and bills. Be careful what you say to the other driver’s insurance company before you get advice.",
          "先就医。然后交换驾驶人、保险与车辆信息，拍照，留下证人联系方式，向自己的保险公司报案，并保存病历与账单。在获得意见前，与对方保险公司交谈须谨慎。", "Primero busque atención médica. Luego intercambie datos del conductor, del seguro y del vehículo, tome fotos, obtenga contactos de testigos, reporte el accidente a su aseguradora y conserve historiales y facturas médicas. Tenga cuidado con lo que dice a la aseguradora del otro conductor antes de recibir asesoría.",
        ),
      },
    ],
  },
  {
    id: "business-ip",
    title: L("Business and intellectual property", "商业与知识产权", "Negocios y propiedad intelectual"),
    items: [
      {
        id: "trademark",
        question: L("Should I register my trademark?", "我应该注册商标吗？", "¿Debo registrar mi marca?"),
        answer: L(
          "If your brand matters to your business, usually yes. A federal registration gives nationwide rights, a public record of ownership, and the right to use the ® symbol. The USPTO’s base filing fee is $350 per class of goods or services (2025 fee schedule). Search for conflicting marks before you file.",
          "如果品牌对企业重要，通常应当注册。联邦注册赋予全国范围的权利、公开的所有权记录，以及使用 ® 符号的权利。USPTO 基本申请费为每类商品或服务 350 美元（2025 年收费表）。递交前请检索是否存在冲突商标。", "Si su marca importa para su negocio, por lo general sí. Un registro federal da derechos en todo el país, un registro público de titularidad y el derecho a usar el símbolo ®. La tarifa base de presentación de la USPTO es de 350 dólares por clase de bienes o servicios (tabla de 2025). Busque marcas en conflicto antes de presentar.",
        ),
      },
      {
        id: "contract-sol",
        question: L(
          "How long do I have to sue over a broken contract?",
          "合同违约的起诉期限是多久？", "¿Cuánto tiempo tengo para demandar por un contrato incumplido?",
        ),
        answer: L(
          "In California, generally four years from the breach for a written contract and two years for an oral contract. A contract can sometimes shorten these periods, and other claims have their own deadlines.",
          "在加州，书面合同一般自违约起四年，口头合同一般为两年。合同有时可以缩短这些期限，其他请求也有各自的期限。", "En California, por lo general cuatro años desde el incumplimiento de un contrato escrito y dos años para un contrato oral. Un contrato a veces puede acortar estos plazos, y otros reclamos tienen sus propios términos.",
        ),
      },
    ],
  },
];

export function allFaqItems() {
  return faqGroups.flatMap((group) => group.items);
}
