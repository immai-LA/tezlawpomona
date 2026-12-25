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
          "Consultations are by appointment, in person, by phone, or by video (Zoom or WeChat video).",
          "咨询须提前预约，可面谈、电话或视频（Zoom 或微信视频）。", "Las consultas son con cita previa, en persona, por teléfono o por video (Zoom o video de WeChat).",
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
          "Bring letters, notices, or court papers with their envelopes; passports and IDs; visas, I-94 records, and any USCIS or immigration-court papers; and, for a car accident, photos, insurance details, and medical records. Copies or phone photos are fine. Also bring a short timeline of what happened.",
          "请携带信件、通知或法院文件及其信封；护照与身份证件；签证、I-94 记录以及任何 USCIS 或移民法庭文件；如属车祸，请一并携带照片、保险信息与病历。复印件或手机照片即可。另请准备简要时间线。", "Traiga cartas, notificaciones o documentos judiciales con sus sobres; pasaportes e identificaciones; visas, registros I-94 y cualquier documento de USCIS o del tribunal de inmigración; y, en un accidente de auto, fotos, datos del seguro e historiales médicos. Bastan copias o fotos del teléfono. Traiga también una cronología breve de lo ocurrido.",
        ),
      },
      {
        id: "outside-ca",
        question: L(
          "Does the firm take cases outside California?",
          "事务所是否受理加州以外的案件？", "¿La firma acepta casos fuera de California?",
        ),
        answer: L(
          "Immigration law is federal, so immigration matters can be handled for clients anywhere in the United States. Car accident injury claims are handled under the law that applies to the crash. Pomona office intake is limited to matters this office can take.",
          "移民法属于联邦法，因此可为全美客户办理移民事务。车祸人身伤害索赔按适用于该事故的法律办理。Pomona 办公室仅受理本办公室可以处理的案件。", "La ley de inmigración es federal, así que los asuntos de inmigración pueden atenderse para clientes en cualquier lugar de Estados Unidos. Los reclamos por lesiones en accidentes de auto se manejan según la ley que aplica al choque. La admisión de la oficina de Pomona se limita a los asuntos que esta oficina puede atender.",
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
];

export function allFaqItems() {
  return faqGroups.flatMap((group) => group.items);
}
