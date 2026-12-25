import type { Localized } from "@/config/siteConfig";

export type PracticeCategory = {
  id: string;
  title: Localized;
  intro: Localized;
};

export type PracticeItem = {
  slug: string;
  categoryId: string;
  badge: Localized;
  title: Localized;
  card: Localized;
  intro: Localized;
  qualify: Localized[];
  process: Localized[];
  documents: Localized[];
  related: string[];
};

export const practiceCategories: PracticeCategory[] = [
  {
    id: "deportation-defense",
    title: {
      en: "Deportation Defense",
      zh: "驱逐辩护",
      es: "Defensa contra la deportación"
    },
    intro: {
      en: "Court and agency options when the government seeks to remove someone from the United States.",
      zh: "当政府寻求将某人遣离美国时，可在法庭与行政机关寻求的途径。",
      es: "Opciones ante el tribunal y las agencias cuando el gobierno busca expulsar a una persona de Estados Unidos."
    }
  },
  {
    id: "family-citizenship",
    title: {
      en: "Keeping Families Together",
      zh: "亲属与入籍",
      es: "Reunificación familiar y ciudadanía"
    },
    intro: {
      en: "Family petitions, green cards, fiancé visas, waivers, and citizenship filings.",
      zh: "亲属申请、绿卡、未婚夫（妻）签证、豁免与入籍申请。",
      es: "Peticiones familiares, residencias, visas de prometido, perdones y solicitudes de ciudadanía."
    }
  },
  {
    id: "humanitarian",
    title: {
      en: "Protection and Humanitarian Relief",
      zh: "人道保护",
      es: "Protección y alivio humanitario"
    },
    intro: {
      en: "Protection for people who fear harm, survived crime or abuse, or may qualify for a temporary program.",
      zh: "为害怕受到伤害、遭受犯罪或虐待，或可能符合临时项目条件的人提供保护。",
      es: "Protección para quienes temen daño, sobrevivieron a un delito o abuso, o pueden calificar para un programa temporal."
    }
  },
  {
    id: "federal-litigation",
    title: {
      en: "Federal Litigation",
      zh: "联邦诉讼",
      es: "Litigios federales"
    },
    intro: {
      en: "Federal court cases that can challenge detention or long agency delays, or seek review of a final immigration order.",
      zh: "可挑战羁押或机关长期拖延，或请求复审最终移民决定的联邦法院案件。",
      es: "Casos en tribunales federales que pueden impugnar una detención o demoras largas de una agencia, o pedir revisión de una orden migratoria final."
    }
  },
  {
    id: "personal-injury",
    title: {
      en: "Car Accident Injuries",
      zh: "车祸理赔",
      es: "Lesiones por accidente automovilístico"
    },
    intro: {
      en: "Injury claims after a vehicle collision, handled on a contingency fee.",
      zh: "车辆碰撞后的人身伤害索赔，按风险代理收费办理。",
      es: "Reclamos por lesiones después de un choque de vehículos, con honorarios de contingencia."
    }
  }
];

export const practiceItems: PracticeItem[] = [
  {
    slug: "deportation-defense",
    categoryId: "deportation-defense",
    badge: {
      en: "EOIR",
      zh: "EOIR",
      es: "EOIR"
    },
    title: {
      en: "Deportation Defense",
      zh: "驱逐辩护",
      es: "Defensa contra la deportación"
    },
    card: {
      en: "Representation in immigration court when the government starts removal proceedings.",
      zh: "当政府启动递解程序时，在移民法庭提供代理。",
      es: "Representación en el tribunal de inmigración cuando el gobierno inicia un proceso de expulsión."
    },
    intro: {
      en: "Deportation defense means answering a Notice to Appear and presenting any relief the person may qualify for. Hearing dates and filing deadlines control the case, so court papers should be reviewed promptly.",
      zh: "驱逐辩护是指回应出庭通知，并提出当事人可能符合条件的救济。开庭日期与递交期限决定案件进程，因此应尽快审阅法院文件。",
      es: "La defensa contra la deportación consiste en responder a una Notificación de Comparecencia y presentar cualquier alivio para el que la persona pueda calificar. Las fechas de audiencia y los plazos controlan el caso, así que los documentos judiciales deben revisarse pronto."
    },
    qualify: [
      {
        en: "You received a Notice to Appear or other immigration-court papers.",
        zh: "您收到了出庭通知或其他移民法庭文件。",
        es: "Recibió una Notificación de Comparecencia u otros documentos del tribunal de inmigración."
      },
      {
        en: "You are in removal proceedings, or a prior order may still be open.",
        zh: "您正处于递解程序中，或先前的命令可能仍未了结。",
        es: "Está en un proceso de expulsión, o una orden anterior puede seguir abierta."
      },
      {
        en: "You may qualify for relief such as asylum, cancellation, or adjustment, depending on your history.",
        zh: "视个人经历，您可能符合庇护、取消递解或身份调整等救济条件。",
        es: "Según su historial, puede calificar para alivio como asilo, cancelación o ajuste."
      },
      {
        en: "A family member is in proceedings and needs counsel before the next hearing.",
        zh: "家人正处于程序中，需要在下次开庭前获得律师协助。",
        es: "Un familiar está en el proceso y necesita abogado antes de la próxima audiencia."
      }
    ],
    process: [
      {
        en: "Collect the Notice to Appear, hearing notices, and any prior immigration orders.",
        zh: "收集出庭通知、开庭通知及任何先前的移民命令。",
        es: "Reúna la Notificación de Comparecencia, los avisos de audiencia y cualquier orden migratoria anterior."
      },
      {
        en: "Review entries, status, family ties, and any criminal or immigration history.",
        zh: "审阅入境、身份、家庭关系以及任何刑事或移民历史。",
        es: "Revise entradas, estatus, vínculos familiares y cualquier historial penal o migratorio."
      },
      {
        en: "Identify possible relief and the evidence each form of relief requires.",
        zh: "确定可能的救济，以及每种救济所需的证据。",
        es: "Identifique el alivio posible y las pruebas que exige cada tipo de alivio."
      },
      {
        en: "Appear at the scheduled hearings, or arrange representation for those dates.",
        zh: "出席已排期的听证，或为这些日期安排代理。",
        es: "Comparezca a las audiencias programadas, o organice representación para esas fechas."
      },
      {
        en: "If the judge denies relief, discuss appeal deadlines promptly.",
        zh: "如法官拒绝救济，请尽快讨论上诉期限。",
        es: "Si el juez niega el alivio, hable pronto sobre los plazos de apelación."
      }
    ],
    documents: [
      {
        en: "Notice to Appear and all hearing notices",
        zh: "出庭通知及所有开庭通知",
        es: "Notificación de Comparecencia y todos los avisos de audiencia"
      },
      {
        en: "Passport, I-94, visas, and prior applications",
        zh: "护照、I-94、签证及过往申请",
        es: "Pasaporte, I-94, visas y solicitudes anteriores"
      },
      {
        en: "Any prior removal, voluntary departure, or bond papers",
        zh: "任何先前的递解、自愿离境或保释文件",
        es: "Cualquier documento anterior de expulsión, salida voluntaria o fianza"
      },
      {
        en: "Court records for any arrest or conviction",
        zh: "任何逮捕或定罪的法院记录",
        es: "Registros judiciales de cualquier arresto o condena"
      },
      {
        en: "Proof of family ties, residence, and work in the United States",
        zh: "在美国的家庭关系、居住与工作证明",
        es: "Prueba de vínculos familiares, residencia y trabajo en Estados Unidos"
      }
    ],
    related: [
      "cancellation-of-removal",
      "immigration-bonds",
      "immigration-appeals"
    ]
  },
  {
    slug: "cancellation-of-removal",
    categoryId: "deportation-defense",
    badge: {
      en: "EOIR-42B",
      zh: "EOIR-42B",
      es: "EOIR-42B"
    },
    title: {
      en: "Cancellation of Removal",
      zh: "取消递解令",
      es: "Cancelación de deportación"
    },
    card: {
      en: "A court application that may stop removal for some people who meet residence, hardship, and character rules.",
      zh: "一项法庭申请，可能使符合居住、困难与品格条件的部分当事人免于被递解。",
      es: "Una solicitud ante el tribunal que puede detener la expulsión de algunas personas que cumplen reglas de residencia, dificultad y carácter."
    },
    intro: {
      en: "Cancellation of removal is decided by an immigration judge. Eligibility depends on the statute that applies, including continuous presence, qualifying relatives, and other bars. Approval is never automatic.",
      zh: "取消递解令由移民法官决定。是否符合条件取决于适用法条，包括连续居留、合格亲属及其他限制。批准从来不是自动的。",
      es: "La cancelación de deportación la decide un juez de inmigración. La elegibilidad depende de la ley que aplica, incluida la presencia continua, familiares que califican y otras prohibiciones. Una aprobación nunca es automática."
    },
    qualify: [
      {
        en: "You are in removal proceedings and may meet the continuous-presence rule that applies to you.",
        zh: "您正处于递解程序中，并可能符合适用于您的连续居留规则。",
        es: "Está en un proceso de expulsión y puede cumplir la regla de presencia continua que le aplica."
      },
      {
        en: "You have a qualifying relative whose hardship may matter under the statute.",
        zh: "您有合格亲属，其困难在法条下可能具有意义。",
        es: "Tiene un familiar que califica y cuya dificultad puede importar según la ley."
      },
      {
        en: "Certain criminal or immigration bars may apply and need a careful review.",
        zh: "某些刑事或移民限制可能适用，需要仔细审查。",
        es: "Ciertas prohibiciones penales o migratorias pueden aplicar y requieren una revisión cuidadosa."
      },
      {
        en: "You can document residence, work, taxes, and family ties over the required period.",
        zh: "您能证明所需期间内的居住、工作、纳税与家庭关系。",
        es: "Puede documentar residencia, trabajo, impuestos y vínculos familiares durante el período exigido."
      }
    ],
    process: [
      {
        en: "Confirm which cancellation statute applies and whether any bar is present.",
        zh: "确认适用哪一条取消递解法条，以及是否存在限制。",
        es: "Confirme qué ley de cancelación aplica y si existe alguna prohibición."
      },
      {
        en: "Build a timeline of entries, departures, and continuous presence.",
        zh: "建立入境、出境与连续居留的时间线。",
        es: "Prepare una cronología de entradas, salidas y presencia continua."
      },
      {
        en: "Gather hardship evidence and proof of good moral character.",
        zh: "收集困难证据以及良好道德品格证明。",
        es: "Reúna pruebas de dificultad y de buen carácter moral."
      },
      {
        en: "File the application and supporting documents with the immigration court.",
        zh: "向移民法庭递交申请及支持文件。",
        es: "Presente la solicitud y los documentos de apoyo ante el tribunal de inmigración."
      },
      {
        en: "Prepare for the individual hearing and any later appeal deadline.",
        zh: "准备实质听证以及之后可能的上诉期限。",
        es: "Prepárese para la audiencia individual y cualquier plazo posterior de apelación."
      }
    ],
    documents: [
      {
        en: "Notice to Appear and court notices",
        zh: "出庭通知与法院通知",
        es: "Notificación de Comparecencia y avisos del tribunal"
      },
      {
        en: "Passports, entry records, and proof of physical presence",
        zh: "护照、入境记录与实际居留证明",
        es: "Pasaportes, registros de entrada y prueba de presencia física"
      },
      {
        en: "Birth or immigration records of qualifying relatives",
        zh: "合格亲属的出生或移民记录",
        es: "Registros de nacimiento o migratorios de familiares que califican"
      },
      {
        en: "Tax returns, employment records, and proof of address",
        zh: "报税表、工作记录与住址证明",
        es: "Declaraciones de impuestos, registros de empleo y prueba de domicilio"
      },
      {
        en: "Certified court dispositions for any arrest",
        zh: "任何逮捕的经认证法院处理结果",
        es: "Resoluciones judiciales certificadas de cualquier arresto"
      },
      {
        en: "Medical, school, or financial records that show hardship",
        zh: "显示困难的医疗、学校或财务记录",
        es: "Registros médicos, escolares o financieros que muestren dificultad"
      }
    ],
    related: [
      "deportation-defense",
      "criminal-convictions",
      "immigration-appeals"
    ]
  },
  {
    slug: "criminal-convictions",
    categoryId: "deportation-defense",
    badge: {
      en: "INA 237(a)(2)",
      zh: "INA 237(a)(2)",
      es: "INA 237(a)(2)"
    },
    title: {
      en: "Criminal Convictions and Immigration",
      zh: "刑事定罪与移民后果",
      es: "Condenas penales e inmigración"
    },
    card: {
      en: "A review of how an arrest or conviction may affect status, relief, or a pending immigration case.",
      zh: "审查逮捕或定罪可能如何影响身份、救济或正在进行的移民案件。",
      es: "Una revisión de cómo un arresto o una condena puede afectar el estatus, el alivio o un caso migratorio pendiente."
    },
    intro: {
      en: "Immigration law uses its own definitions. A case that looks minor in criminal court can still affect admission, deportability, or eligibility for relief. The exact record matters more than the common name of the charge.",
      zh: "移民法使用自身的定义。在刑事法院看似轻微的案件，仍可能影响入境、可递解性或救济资格。具体记录比罪名的通俗叫法更重要。",
      es: "La ley de inmigración usa sus propias definiciones. Un caso que parece menor en el tribunal penal aún puede afectar la admisión, la deportabilidad o la elegibilidad para alivio. El registro exacto importa más que el nombre común del cargo."
    },
    qualify: [
      {
        en: "You have an arrest, citation, or conviction and a pending or future immigration filing.",
        zh: "您有逮捕、传票或定罪，并且有待决或将来的移民申请。",
        es: "Tiene un arresto, citación o condena y una presentación migratoria pendiente o futura."
      },
      {
        en: "You are in removal proceedings and a criminal record may be alleged.",
        zh: "您正处于递解程序中，且可能被指控有刑事记录。",
        es: "Está en un proceso de expulsión y puede alegarse un antecedente penal."
      },
      {
        en: "You need to know whether a past case is a conviction for immigration purposes.",
        zh: "您需要了解过往案件在移民法上是否构成定罪。",
        es: "Necesita saber si un caso anterior es una condena para fines migratorios."
      },
      {
        en: "You are considering travel, a green card, or citizenship after a criminal case.",
        zh: "您在刑事案件之后考虑出行、绿卡或入籍。",
        es: "Está considerando viajar, una residencia o la ciudadanía después de un caso penal."
      }
    ],
    process: [
      {
        en: "Obtain certified court records, not just a background-check summary.",
        zh: "取得经认证的法院记录，而不仅是背景调查摘要。",
        es: "Obtenga registros judiciales certificados, no solo un resumen de antecedentes."
      },
      {
        en: "Compare the statute of conviction with the immigration ground that may apply.",
        zh: "将定罪法条与可能适用的移民事由对照。",
        es: "Compare la ley de la condena con el motivo migratorio que pueda aplicar."
      },
      {
        en: "Identify whether the record affects admission, deportability, or a form of relief.",
        zh: "确定该记录是否影响入境、可递解性或某种救济。",
        es: "Identifique si el registro afecta la admisión, la deportabilidad o un tipo de alivio."
      },
      {
        en: "Coordinate with any pending court or USCIS case before the next filing or hearing.",
        zh: "在下次递交或开庭前，与任何待决的法庭或 USCIS 案件协调。",
        es: "Coordine con cualquier caso pendiente ante el tribunal o USCIS antes de la próxima presentación o audiencia."
      }
    ],
    documents: [
      {
        en: "Certified complaint, plea, and disposition for each case",
        zh: "每起案件的经认证起诉书、答辩与处理结果",
        es: "Acusación, declaración y resolución certificadas de cada caso"
      },
      {
        en: "Police reports if they are part of the immigration record",
        zh: "如属于移民档案的一部分，提供警察报告",
        es: "Informes policiales si forman parte del expediente migratorio"
      },
      {
        en: "Proof that probation, fines, or required classes were completed",
        zh: "缓刑、罚款或规定课程已完成的证明",
        es: "Prueba de que se cumplió la libertad condicional, las multas o las clases requeridas"
      },
      {
        en: "Current immigration notices and prior applications",
        zh: "当前移民通知与过往申请",
        es: "Avisos migratorios actuales y solicitudes anteriores"
      },
      {
        en: "Passport and any prior visas or entry records",
        zh: "护照及任何先前签证或入境记录",
        es: "Pasaporte y cualquier visa o registro de entrada anterior"
      }
    ],
    related: [
      "deportation-defense",
      "cancellation-of-removal",
      "immigration-appeals"
    ]
  },
  {
    slug: "immigration-bonds",
    categoryId: "deportation-defense",
    badge: {
      en: "ICE Bond",
      zh: "ICE Bond",
      es: "ICE Bond"
    },
    title: {
      en: "Immigration Bonds",
      zh: "移民保释",
      es: "Fianzas de inmigración"
    },
    card: {
      en: "Help locating a detained person and asking for release on bond when the law allows it.",
      zh: "协助查找被羁押人，并在法律允许时申请保释释放。",
      es: "Ayuda para localizar a una persona detenida y pedir la liberación bajo fianza cuando la ley lo permite."
    },
    intro: {
      en: "Some detained people may ask an immigration judge for a bond hearing. Others are held under rules that do not allow bond. Who may request bond has changed over time, so the detention history and entry facts need a current review.",
      zh: "部分被羁押人可以向移民法官申请保释听证。另一些人则依据不允许保释的规则被羁押。谁可以申请保释随时间变化，因此需要根据当前规则审查羁押经过与入境事实。",
      es: "Algunas personas detenidas pueden pedir a un juez de inmigración una audiencia de fianza. Otras permanecen detenidas bajo reglas que no permiten fianza. Quién puede pedir fianza ha cambiado con el tiempo, así que el historial de detención y los hechos de entrada necesitan una revisión actual."
    },
    qualify: [
      {
        en: "A family member is detained by ICE and you have, or can find, the A-number.",
        zh: "家人被 ICE 羁押，您已有或可以查到 A 号码。",
        es: "Un familiar está detenido por ICE y usted tiene, o puede encontrar, el número A."
      },
      {
        en: "The person may be eligible to ask a judge for bond.",
        zh: "该当事人可能有资格向法官申请保释。",
        es: "La persona puede ser elegible para pedir fianza a un juez."
      },
      {
        en: "A prior bond was denied or set higher than the family can pay.",
        zh: "先前保释被拒，或金额高于家庭能够支付的水平。",
        es: "Una fianza anterior fue negada o fijada por encima de lo que la familia puede pagar."
      },
      {
        en: "Release may also require a separate federal-court review if bond is unavailable.",
        zh: "如无法保释，释放还可能需要另行进行联邦法院审查。",
        es: "La liberación también puede requerir una revisión aparte en un tribunal federal si no hay fianza."
      }
    ],
    process: [
      {
        en: "Find the person and confirm the detention location and A-number.",
        zh: "查找当事人，并确认羁押地点与 A 号码。",
        es: "Localice a la persona y confirme el lugar de detención y el número A."
      },
      {
        en: "Review entry history, criminal records, and any prior removal order.",
        zh: "审阅入境历史、刑事记录以及任何先前的递解令。",
        es: "Revise el historial de entrada, antecedentes penales y cualquier orden de expulsión anterior."
      },
      {
        en: "Determine whether a bond hearing is available under current rules.",
        zh: "确定按现行规则是否可以申请保释听证。",
        es: "Determine si hay audiencia de fianza disponible según las reglas actuales."
      },
      {
        en: "Prepare evidence of identity, community ties, and appearance at future hearings.",
        zh: "准备身份、社区联系以及将来出庭的证据。",
        es: "Prepare pruebas de identidad, vínculos comunitarios y comparecencia en audiencias futuras."
      },
      {
        en: "If bond is denied or unavailable, discuss appeal or habeas options promptly.",
        zh: "如保释被拒或无法申请，请尽快讨论上诉或人身保护令途径。",
        es: "Si la fianza se niega o no está disponible, hable pronto sobre apelación o hábeas corpus."
      }
    ],
    documents: [
      {
        en: "A-number and detention location",
        zh: "A 号码与羁押地点",
        es: "Número A y lugar de detención"
      },
      {
        en: "Passport, birth certificate, and any immigration papers",
        zh: "护照、出生证明及任何移民文件",
        es: "Pasaporte, acta de nacimiento y cualquier documento migratorio"
      },
      {
        en: "Proof of address, employment, and family ties for a proposed sponsor",
        zh: "拟议担保人的住址、工作与家庭关系证明",
        es: "Prueba de domicilio, empleo y vínculos familiares de un patrocinador propuesto"
      },
      {
        en: "Court records for any arrest",
        zh: "任何逮捕的法院记录",
        es: "Registros judiciales de cualquier arresto"
      },
      {
        en: "Any Notice to Appear or prior bond decision",
        zh: "任何出庭通知或先前的保释决定",
        es: "Cualquier Notificación de Comparecencia o decisión anterior de fianza"
      }
    ],
    related: [
      "deportation-defense",
      "habeas-corpus",
      "immigration-appeals"
    ]
  },
  {
    slug: "immigration-appeals",
    categoryId: "deportation-defense",
    badge: {
      en: "EOIR-26",
      zh: "EOIR-26",
      es: "EOIR-26"
    },
    title: {
      en: "Immigration Appeals",
      zh: "移民上诉",
      es: "Apelaciones de inmigración"
    },
    card: {
      en: "Appeals of immigration-judge decisions to the Board of Immigration Appeals, within the deadline that applies.",
      zh: "在适用期限内，就移民法官的决定向移民上诉委员会提出上诉。",
      es: "Apelaciones de decisiones de un juez de inmigración ante la Junta de Apelaciones de Inmigración, dentro del plazo que aplique."
    },
    intro: {
      en: "An appeal asks the Board of Immigration Appeals to review a judge’s decision. Appeal windows are short and can change. Missing the deadline can end the chance to appeal, so the decision date should be checked immediately.",
      zh: "上诉是请求移民上诉委员会审查法官的决定。上诉期限很短，且可能变化。错过期限可能丧失上诉机会，因此应立即核对决定日期。",
      es: "Una apelación pide a la Junta de Apelaciones de Inmigración que revise la decisión de un juez. Los plazos de apelación son cortos y pueden cambiar. Perder el plazo puede terminar la oportunidad de apelar, así que la fecha de la decisión debe revisarse de inmediato."
    },
    qualify: [
      {
        en: "An immigration judge issued a decision you want reviewed.",
        zh: "移民法官作出了您希望复审的决定。",
        es: "Un juez de inmigración emitió una decisión que usted quiere que se revise."
      },
      {
        en: "The appeal deadline has not passed, or you need to confirm the deadline that applies.",
        zh: "上诉期限尚未届满，或您需要确认适用的期限。",
        es: "El plazo de apelación no ha vencido, o necesita confirmar el plazo que aplica."
      },
      {
        en: "You received a written decision or notice of the ruling.",
        zh: "您收到了书面决定或裁决通知。",
        es: "Recibió una decisión escrita o un aviso del fallo."
      },
      {
        en: "You may later need federal-court review if the Board dismisses the appeal.",
        zh: "如委员会驳回上诉，之后可能需要联邦法院复审。",
        es: "Más adelante puede necesitar revisión de un tribunal federal si la Junta desestima la apelación."
      }
    ],
    process: [
      {
        en: "Confirm the decision date and the appeal deadline that applies to that date.",
        zh: "确认决定日期以及适用于该日期的上诉期限。",
        es: "Confirme la fecha de la decisión y el plazo de apelación que aplica a esa fecha."
      },
      {
        en: "File the notice of appeal and pay or request a waiver of the required fee.",
        zh: "递交上诉通知，并缴纳或申请免除规定费用。",
        es: "Presente el aviso de apelación y pague o solicite la exención de la tarifa requerida."
      },
      {
        en: "Order the hearing record and identify the legal errors to raise.",
        zh: "调取听证记录，并确定要提出的法律错误。",
        es: "Solicite el expediente de la audiencia e identifique los errores legales que se plantearán."
      },
      {
        en: "File the brief and any motion that belongs with the appeal.",
        zh: "递交诉状以及与上诉相关的任何动议。",
        es: "Presente el escrito y cualquier moción que corresponda a la apelación."
      },
      {
        en: "If the Board dismisses the appeal, review any federal petition deadline at once.",
        zh: "如委员会驳回上诉，立即审查任何联邦申请的期限。",
        es: "Si la Junta desestima la apelación, revise de inmediato cualquier plazo de petición federal."
      }
    ],
    documents: [
      {
        en: "Immigration judge decision and hearing notices",
        zh: "移民法官决定与开庭通知",
        es: "Decisión del juez de inmigración y avisos de audiencia"
      },
      {
        en: "Notice to Appear and the applications that were filed",
        zh: "出庭通知及已递交的申请",
        es: "Notificación de Comparecencia y las solicitudes que se presentaron"
      },
      {
        en: "Prior filings and any written submissions from the hearing",
        zh: "先前递交材料及听证中的任何书面材料",
        es: "Presentaciones anteriores y cualquier escrito de la audiencia"
      },
      {
        en: "Proof of fee payment or a fee-waiver request",
        zh: "缴费证明或费用免除申请",
        es: "Prueba de pago de tarifa o solicitud de exención"
      },
      {
        en: "Any new evidence that the appeal rules allow",
        zh: "上诉规则允许的任何新证据",
        es: "Cualquier prueba nueva que permitan las reglas de apelación"
      }
    ],
    related: [
      "deportation-defense",
      "petition-for-review",
      "cancellation-of-removal"
    ]
  },
  {
    slug: "green-card",
    categoryId: "family-citizenship",
    badge: {
      en: "I-130 · I-485",
      zh: "I-130 · I-485",
      es: "I-130 · I-485"
    },
    title: {
      en: "Green Card",
      zh: "绿卡",
      es: "Residencia permanente"
    },
    card: {
      en: "Permanent residence through a family petition, adjustment of status, or consular processing.",
      zh: "通过亲属申请、身份调整或领事程序取得永久居留。",
      es: "Residencia permanente mediante una petición familiar, ajuste de estatus o proceso consular."
    },
    intro: {
      en: "A green card is lawful permanent residence. The path depends on who is petitioning, where the applicant is, and whether any immigration bar applies. Each filing has its own evidence and timing rules.",
      zh: "绿卡即合法永久居留。路径取决于谁提出申请、申请人在何处，以及是否存在移民限制。每项申请都有各自的证据与时间规则。",
      es: "Una tarjeta de residencia es la residencia permanente legal. El camino depende de quién presenta la petición, dónde está el solicitante y si aplica alguna prohibición migratoria. Cada presentación tiene sus propias reglas de prueba y plazos."
    },
    qualify: [
      {
        en: "You have a qualifying family relationship, or you are the intending applicant.",
        zh: "您有符合条件的亲属关系，或您是拟申请人。",
        es: "Tiene una relación familiar que califica, o usted es el solicitante previsto."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the petitioner’s U.S. citizenship or permanent residence",
        zh: "申请人的美国公民或永久居留证明",
        es: "Prueba de la ciudadanía o residencia permanente del peticionario en EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "family-petitions",
      "adjustment-of-status",
      "consular-processing"
    ]
  },
  {
    slug: "family-petitions",
    categoryId: "family-citizenship",
    badge: {
      en: "I-130",
      zh: "I-130",
      es: "I-130"
    },
    title: {
      en: "Family Petitions",
      zh: "亲属移民申请",
      es: "Peticiones familiares"
    },
    card: {
      en: "A petition that asks USCIS to recognize a qualifying family relationship for immigration.",
      zh: "请求 USCIS 承认符合条件的亲属关系以办理移民的申请。",
      es: "Una petición que pide a USCIS reconocer una relación familiar que califica para inmigración."
    },
    intro: {
      en: "Form I-130 is the usual first step when a U.S. citizen or permanent resident petitions for a qualifying relative. Approval of the petition does not itself grant a visa or a green card.",
      zh: "当美国公民或永久居民为合格亲属提出申请时，I-130 表通常是第一步。申请获批本身并不授予签证或绿卡。",
      es: "El Formulario I-130 suele ser el primer paso cuando un ciudadano o residente permanente de EE. UU. pide por un familiar que califica. La aprobación de la petición no otorga por sí sola una visa ni una residencia."
    },
    qualify: [
      {
        en: "You have a qualifying family relationship, or you are the intending applicant.",
        zh: "您有符合条件的亲属关系，或您是拟申请人。",
        es: "Tiene una relación familiar que califica, o usted es el solicitante previsto."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the petitioner’s U.S. citizenship or permanent residence",
        zh: "申请人的美国公民或永久居留证明",
        es: "Prueba de la ciudadanía o residencia permanente del peticionario en EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "green-card",
      "marriage-green-card",
      "consular-processing"
    ]
  },
  {
    slug: "marriage-green-card",
    categoryId: "family-citizenship",
    badge: {
      en: "I-130 + I-485",
      zh: "I-130 + I-485",
      es: "I-130 + I-485"
    },
    title: {
      en: "Marriage Green Card",
      zh: "婚姻绿卡",
      es: "Residencia por matrimonio"
    },
    card: {
      en: "A family case based on a marriage to a U.S. citizen or permanent resident, including proof that the marriage is real.",
      zh: "基于与美国公民或永久居民婚姻的亲属案件，包括证明婚姻真实。",
      es: "Un caso familiar basado en el matrimonio con un ciudadano o residente permanente de EE. UU., incluida la prueba de que el matrimonio es real."
    },
    intro: {
      en: "A marriage green card requires a valid marriage and evidence that the couple shares a life together. If the marriage is recent, the first card may be conditional and later require Form I-751.",
      zh: "婚姻绿卡需要有效婚姻，以及夫妻共同生活的证据。如婚姻时间较短，首次取得的绿卡可能附带条件，之后需递交 I-751 表。",
      es: "Una residencia por matrimonio exige un matrimonio válido y pruebas de que la pareja comparte una vida en común. Si el matrimonio es reciente, la primera tarjeta puede ser condicional y luego requerir el Formulario I-751."
    },
    qualify: [
      {
        en: "You have a qualifying family relationship, or you are the intending applicant.",
        zh: "您有符合条件的亲属关系，或您是拟申请人。",
        es: "Tiene una relación familiar que califica, o usted es el solicitante previsto."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the petitioner’s U.S. citizenship or permanent residence",
        zh: "申请人的美国公民或永久居留证明",
        es: "Prueba de la ciudadanía o residencia permanente del peticionario en EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "family-petitions",
      "removal-of-conditions",
      "adjustment-of-status"
    ]
  },
  {
    slug: "removal-of-conditions",
    categoryId: "family-citizenship",
    badge: {
      en: "I-751",
      zh: "I-751",
      es: "I-751"
    },
    title: {
      en: "Removal of Conditions (I-751)",
      zh: "临时绿卡转永久（I-751）",
      es: "Eliminación de condiciones (I-751)"
    },
    card: {
      en: "The filing that asks USCIS to remove conditions from a two-year marriage-based green card.",
      zh: "请求 USCIS 解除两年期婚姻绿卡所附条件的申请。",
      es: "La presentación que pide a USCIS quitar las condiciones de una residencia por matrimonio de dos años."
    },
    intro: {
      en: "A conditional resident generally files Form I-751 in the 90 days before the card expires. Joint filing is the usual path. Waivers exist for some people who cannot file jointly, and those waivers have their own evidence rules.",
      zh: "附条件永久居民一般在绿卡到期前 90 天内递交 I-751 表。共同递交是通常路径。部分无法共同递交的人可申请豁免，这些豁免有各自的证据规则。",
      es: "Un residente condicional por lo general presenta el Formulario I-751 en los 90 días antes de que venza la tarjeta. La presentación conjunta es el camino habitual. Existen exenciones para algunas personas que no pueden presentar en conjunto, y esas exenciones tienen sus propias reglas de prueba."
    },
    qualify: [
      {
        en: "You have a conditional green card based on marriage.",
        zh: "您持有基于婚姻的附条件绿卡。",
        es: "Tiene una residencia condicional basada en el matrimonio."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the 90-day filing window before the conditional card expires.",
        zh: "确认附条件绿卡到期前的 90 天递交窗口。",
        es: "Confirme la ventana de presentación de 90 días antes de que venza la tarjeta condicional."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the petitioner’s U.S. citizenship or permanent residence",
        zh: "申请人的美国公民或永久居留证明",
        es: "Prueba de la ciudadanía o residencia permanente del peticionario en EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "marriage-green-card",
      "green-card",
      "citizenship"
    ]
  },
  {
    slug: "adjustment-of-status",
    categoryId: "family-citizenship",
    badge: {
      en: "I-485",
      zh: "I-485",
      es: "I-485"
    },
    title: {
      en: "Adjustment of Status",
      zh: "境内身份调整",
      es: "Ajuste de estatus"
    },
    card: {
      en: "An application to become a permanent resident without leaving the United States, when the law allows it.",
      zh: "在法律允许时，无需离开美国即可成为永久居民的申请。",
      es: "Una solicitud para convertirse en residente permanente sin salir de Estados Unidos, cuando la ley lo permite."
    },
    intro: {
      en: "Adjustment of status is filed on Form I-485. Not everyone inside the United States can adjust. Entry history, current status, and any prior immigration problems can change whether this path is available.",
      zh: "身份调整通过 I-485 表提出。并非所有身在美国的人都能调整身份。入境历史、当前身份以及任何过往移民问题，都可能改变这条路径是否可用。",
      es: "El ajuste de estatus se presenta en el Formulario I-485. No todas las personas dentro de Estados Unidos pueden ajustar. El historial de entrada, el estatus actual y cualquier problema migratorio anterior pueden cambiar si este camino está disponible."
    },
    qualify: [
      {
        en: "You have a qualifying family relationship, or you are the intending applicant.",
        zh: "您有符合条件的亲属关系，或您是拟申请人。",
        es: "Tiene una relación familiar que califica, o usted es el solicitante previsto."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the petitioner’s U.S. citizenship or permanent residence",
        zh: "申请人的美国公民或永久居留证明",
        es: "Prueba de la ciudadanía o residencia permanente del peticionario en EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "green-card",
      "family-petitions",
      "consular-processing"
    ]
  },
  {
    slug: "consular-processing",
    categoryId: "family-citizenship",
    badge: {
      en: "DS-260",
      zh: "DS-260",
      es: "DS-260"
    },
    title: {
      en: "Consular Processing",
      zh: "领事馆程序",
      es: "Proceso consular"
    },
    card: {
      en: "The immigrant-visa process at a U.S. consulate after a petition is approved and a visa is available.",
      zh: "申请获批且签证名额可用后，在美国领事馆办理移民签证的程序。",
      es: "El proceso de visa de inmigrante en un consulado de EE. UU. después de que se aprueba una petición y hay una visa disponible."
    },
    intro: {
      en: "Consular processing is used when the applicant will interview abroad. After petition approval, the case usually moves to the National Visa Center and then to a consulate. Travel and unlawful-presence issues should be reviewed before anyone leaves the United States.",
      zh: "当申请人将在境外参加面谈时，使用领事程序。申请获批后，案件通常转至国家签证中心，再转至领事馆。任何人离开美国前，都应审查出行与非法居留问题。",
      es: "El proceso consular se usa cuando el solicitante tendrá la entrevista en el extranjero. Después de la aprobación de la petición, el caso suele pasar al Centro Nacional de Visas y luego a un consulado. Los problemas de viaje y presencia ilegal deben revisarse antes de que alguien salga de Estados Unidos."
    },
    qualify: [
      {
        en: "You have a qualifying family relationship, or you are the intending applicant.",
        zh: "您有符合条件的亲属关系，或您是拟申请人。",
        es: "Tiene una relación familiar que califica, o usted es el solicitante previsto."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the petitioner’s U.S. citizenship or permanent residence",
        zh: "申请人的美国公民或永久居留证明",
        es: "Prueba de la ciudadanía o residencia permanente del peticionario en EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "family-petitions",
      "waivers-i601a",
      "green-card"
    ]
  },
  {
    slug: "k1-fiance-visa",
    categoryId: "family-citizenship",
    badge: {
      en: "I-129F",
      zh: "I-129F",
      es: "I-129F"
    },
    title: {
      en: "K-1 Fiancé Visa",
      zh: "K-1 未婚夫（妻）签证",
      es: "Visa de prometido K-1"
    },
    card: {
      en: "A visa path for a foreign fiancé(e) of a U.S. citizen who plans to marry in the United States.",
      zh: "为计划在美国结婚的美国公民外籍未婚夫（妻）提供的签证路径。",
      es: "Un camino de visa para el prometido o la prometida extranjera de un ciudadano de EE. UU. que planea casarse en Estados Unidos."
    },
    intro: {
      en: "A K-1 case starts with Form I-129F. The couple generally must have met in person within the prior two years, unless a narrow exception applies. After entry, the marriage and a later green-card filing have their own deadlines.",
      zh: "K-1 案件从 I-129F 表开始。除狭窄例外外，双方一般须在此前两年内见过面。入境后，结婚以及之后的绿卡申请各有期限。",
      es: "Un caso K-1 comienza con el Formulario I-129F. La pareja por lo general debe haberse conocido en persona en los dos años anteriores, salvo una excepción estrecha. Después de la entrada, el matrimonio y la posterior solicitud de residencia tienen sus propios plazos."
    },
    qualify: [
      {
        en: "You have a qualifying family relationship, or you are the intending applicant.",
        zh: "您有符合条件的亲属关系，或您是拟申请人。",
        es: "Tiene una relación familiar que califica, o usted es el solicitante previsto."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Proof of the U.S. citizen petitioner’s citizenship",
        zh: "美国公民申请人的公民身份证明",
        es: "Prueba de la ciudadanía del peticionario ciudadano de EE. UU."
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "marriage-green-card",
      "family-petitions",
      "adjustment-of-status"
    ]
  },
  {
    slug: "waivers-i601a",
    categoryId: "family-citizenship",
    badge: {
      en: "I-601A",
      zh: "I-601A",
      es: "I-601A"
    },
    title: {
      en: "Waivers (I-601A)",
      zh: "豁免申请（I-601A）",
      es: "Perdones migratorios (I-601A)"
    },
    card: {
      en: "A provisional waiver that some people seek before consular processing when unlawful presence may trigger a bar.",
      zh: "当非法居留可能触发禁止入境时，部分人在领事程序前寻求的临时豁免。",
      es: "Un perdón provisional que algunas personas buscan antes del proceso consular cuando la presencia ilegal puede activar una prohibición."
    },
    intro: {
      en: "Form I-601A is a provisional unlawful-presence waiver. It does not forgive every immigration problem, and approval is not guaranteed. The hardship showing and the underlying immigrant case both need careful preparation.",
      zh: "I-601A 表是非法居留的临时豁免。它并不能消除所有移民问题，批准也不获保证。困难证明与基础移民案件都需要仔细准备。",
      es: "El Formulario I-601A es un perdón provisional por presencia ilegal. No perdona todos los problemas migratorios, y la aprobación no está garantizada. La prueba de dificultad y el caso inmigrante de base necesitan una preparación cuidadosa."
    },
    qualify: [
      {
        en: "You are the beneficiary of an approved immigrant petition and may face an unlawful-presence bar.",
        zh: "您是已获批移民申请的受益人，并可能面临非法居留禁令。",
        es: "Es beneficiario de una petición inmigrante aprobada y puede enfrentar una prohibición por presencia ilegal."
      },
      {
        en: "The petitioner’s status can support the filing that applies to this case.",
        zh: "申请人的身份能够支持本案适用的申请。",
        es: "El estatus del peticionario puede sostener la presentación que aplica a este caso."
      },
      {
        en: "Entry history, prior filings, and any immigration bar still need review.",
        zh: "入境历史、过往申请以及任何移民限制仍需审查。",
        es: "El historial de entrada, las presentaciones anteriores y cualquier prohibición migratoria aún deben revisarse."
      },
      {
        en: "You can gather civil documents and proof of the relationship.",
        zh: "您能收集民事文件与关系证明。",
        es: "Puede reunir documentos civiles y prueba de la relación."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Passports, birth certificates, and marriage or prior-marriage records",
        zh: "护照、出生证明以及结婚或先前婚姻记录",
        es: "Pasaportes, actas de nacimiento y registros de matrimonio o de matrimonios anteriores"
      },
      {
        en: "Approved immigrant petition and National Visa Center notices",
        zh: "已获批的移民申请与国家签证中心通知",
        es: "Petición inmigrante aprobada y avisos del Centro Nacional de Visas"
      },
      {
        en: "I-94 records, visas, and prior immigration notices",
        zh: "I-94 记录、签证与过往移民通知",
        es: "Registros I-94, visas y avisos migratorios anteriores"
      },
      {
        en: "Tax returns or other financial records if a support form is required",
        zh: "如需经济担保表，提供报税表或其他财务记录",
        es: "Declaraciones de impuestos u otros registros financieros si se exige un formulario de sostenimiento"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      },
      {
        en: "Photos and any prior approval or denial notices",
        zh: "照片以及任何先前的批准或拒绝通知",
        es: "Fotos y cualquier aviso anterior de aprobación o denegación"
      }
    ],
    related: [
      "consular-processing",
      "family-petitions",
      "green-card"
    ]
  },
  {
    slug: "citizenship",
    categoryId: "family-citizenship",
    badge: {
      en: "N-400",
      zh: "N-400",
      es: "N-400"
    },
    title: {
      en: "Citizenship",
      zh: "入籍公民",
      es: "Ciudadanía"
    },
    card: {
      en: "Naturalization for eligible permanent residents, including preparation for the English and civics interview.",
      zh: "符合条件的永久居民入籍，包括英语与公民常识面谈准备。",
      es: "Naturalización para residentes permanentes elegibles, incluida la preparación para la entrevista de inglés y educación cívica."
    },
    intro: {
      en: "Most applicants file Form N-400 after meeting residence, physical-presence, and other statutory rules. The interview includes English and civics questions drawn from the current USCIS test materials. Study the official materials; this page does not list a question count or a pass rate.",
      zh: "多数申请人在符合居住、实际居留及其他法定规则后递交 N-400 表。面谈包括来自 USCIS 现行考试材料的英语与公民常识问题。请学习官方材料；本页不列出题目数量或通过率。",
      es: "La mayoría de los solicitantes presentan el Formulario N-400 después de cumplir las reglas de residencia, presencia física y otras reglas legales. La entrevista incluye preguntas de inglés y educación cívica tomadas de los materiales vigentes de USCIS. Estudie los materiales oficiales; esta página no indica un número de preguntas ni una tasa de aprobación."
    },
    qualify: [
      {
        en: "You are a permanent resident and may meet the residence and physical-presence rules.",
        zh: "您是永久居民，并可能符合居住与实际居留规则。",
        es: "Es residente permanente y puede cumplir las reglas de residencia y presencia física."
      },
      {
        en: "You can prepare for the English and civics interview using current USCIS materials.",
        zh: "您可以使用 USCIS 现行材料准备英语与公民常识面谈。",
        es: "Puede prepararse para la entrevista de inglés y educación cívica con los materiales vigentes de USCIS."
      },
      {
        en: "Travel history, taxes, and any criminal record still need review.",
        zh: "出行历史、纳税以及任何刑事记录仍需审查。",
        es: "El historial de viajes, los impuestos y cualquier antecedente penal aún deben revisarse."
      },
      {
        en: "You have your green card and the civil documents the application asks for.",
        zh: "您持有绿卡以及申请所要求的民事文件。",
        es: "Tiene su tarjeta de residencia y los documentos civiles que pide la solicitud."
      }
    ],
    process: [
      {
        en: "Confirm the correct petition or application and whether a visa is currently available.",
        zh: "确认正确的申请表，以及目前是否有签证名额。",
        es: "Confirme la petición o solicitud correcta y si hay una visa disponible en este momento."
      },
      {
        en: "Collect civil documents, translations, and relationship evidence.",
        zh: "收集民事文件、翻译件与关系证据。",
        es: "Reúna documentos civiles, traducciones y pruebas de la relación."
      },
      {
        en: "File with USCIS, the National Visa Center, or a consulate, depending on the path.",
        zh: "视路径向 USCIS、国家签证中心或领事馆递交。",
        es: "Presente ante USCIS, el Centro Nacional de Visas o un consulado, según el camino."
      },
      {
        en: "Prepare for biometrics, an interview, or a request for more evidence.",
        zh: "准备生物识别、面谈或补件要求。",
        es: "Prepárese para biométricos, una entrevista o una solicitud de más pruebas."
      },
      {
        en: "After a decision, calendar any follow-up filing, such as removing conditions or later citizenship.",
        zh: "决定作出后，记下后续申请，例如解除条件或日后入籍。",
        es: "Después de una decisión, anote cualquier presentación de seguimiento, como quitar condiciones o la ciudadanía más adelante."
      }
    ],
    documents: [
      {
        en: "Permanent resident card and passport",
        zh: "永久居民卡与护照",
        es: "Tarjeta de residente permanente y pasaporte"
      },
      {
        en: "Travel history and any long trips outside the United States",
        zh: "出行历史以及任何长时间离开美国的行程",
        es: "Historial de viajes y cualquier viaje largo fuera de Estados Unidos"
      },
      {
        en: "Tax records and proof of address for the required period",
        zh: "所需期间的税务记录与住址证明",
        es: "Registros de impuestos y prueba de domicilio del período exigido"
      },
      {
        en: "Marriage or divorce records if they affect the filing",
        zh: "如影响申请，提供结婚或离婚记录",
        es: "Registros de matrimonio o divorcio si afectan la presentación"
      },
      {
        en: "Certified court records for any arrest",
        zh: "任何逮捕的经认证法院记录",
        es: "Registros judiciales certificados de cualquier arresto"
      },
      {
        en: "Current USCIS civics study materials",
        zh: "USCIS 现行公民常识学习材料",
        es: "Materiales vigentes de estudio cívico de USCIS"
      }
    ],
    related: [
      "green-card",
      "removal-of-conditions",
      "family-petitions"
    ]
  },
  {
    slug: "asylum",
    categoryId: "humanitarian",
    badge: {
      en: "I-589",
      zh: "I-589",
      es: "I-589"
    },
    title: {
      en: "Asylum",
      zh: "庇护申请",
      es: "Asilo"
    },
    card: {
      en: "Protection for people who fear persecution on a protected ground if returned to their country.",
      zh: "为如被遣返将因受保护理由害怕遭受迫害的人提供保护。",
      es: "Protección para personas que temen persecución por un motivo protegido si regresan a su país."
    },
    intro: {
      en: "Asylum may be requested affirmatively with USCIS or defensively in immigration court. A one-year filing rule generally applies, with narrow exceptions. Each case turns on the facts, the country conditions, and the evidence.",
      zh: "庇护可向 USCIS 主动申请，或在移民法庭防御性提出。一般适用一年申请规则，例外范围很窄。每案取决于事实、该国状况与证据。",
      es: "El asilo puede pedirse de forma afirmativa ante USCIS o de forma defensiva en el tribunal de inmigración. Por lo general aplica una regla de presentación de un año, con excepciones estrechas. Cada caso depende de los hechos, las condiciones del país y las pruebas."
    },
    qualify: [
      {
        en: "You fear persecution on a protected ground if returned to your country.",
        zh: "如被遣返，您因受保护理由害怕遭受迫害。",
        es: "Teme persecución por un motivo protegido si regresa a su país."
      },
      {
        en: "You can describe what happened and gather supporting records.",
        zh: "您能说明发生了什么，并收集支持记录。",
        es: "Puede describir lo que ocurrió y reunir registros de apoyo."
      },
      {
        en: "Filing windows, age rules, or country designations may apply and need a current check.",
        zh: "申请窗口、年龄规则或国家指定可能适用，需要按现行规定核对。",
        es: "Pueden aplicar ventanas de presentación, reglas de edad o designaciones de país, y deben revisarse según las reglas vigentes."
      },
      {
        en: "A related court case, police report, or family situation may affect the filing.",
        zh: "相关法院案件、警察报告或家庭情况可能影响申请。",
        es: "Un caso judicial relacionado, un informe policial o una situación familiar puede afectar la presentación."
      }
    ],
    process: [
      {
        en: "Check the one-year filing rule and any exception that may apply.",
        zh: "核对一年申请规则以及可能适用的任何例外。",
        es: "Revise la regla de presentación de un año y cualquier excepción que pueda aplicar."
      },
      {
        en: "Collect identity records, a timeline, and supporting evidence.",
        zh: "收集身份记录、时间线与支持证据。",
        es: "Reúna registros de identidad, una cronología y pruebas de apoyo."
      },
      {
        en: "Prepare the application and any required certification or court finding.",
        zh: "准备申请以及任何所需的证明或法院认定。",
        es: "Prepare la solicitud y cualquier certificación o hallazgo judicial requerido."
      },
      {
        en: "File with the correct agency or court and keep every receipt.",
        zh: "向正确的机关或法院递交，并保留每一份收据。",
        es: "Presente ante la agencia o el tribunal correcto y conserve cada recibo."
      },
      {
        en: "Prepare for biometrics, an interview, or a hearing if one is scheduled.",
        zh: "如已安排，准备生物识别、面谈或听证。",
        es: "Prepárese para biométricos, una entrevista o una audiencia si se programa una."
      }
    ],
    documents: [
      {
        en: "Passport, birth certificate, and any U.S. identity documents",
        zh: "护照、出生证明及任何美国身份证件",
        es: "Pasaporte, acta de nacimiento y cualquier documento de identidad de EE. UU."
      },
      {
        en: "A written timeline of the events that support the case",
        zh: "支持案件的事件书面时间线",
        es: "Una cronología escrita de los hechos que sostienen el caso"
      },
      {
        en: "Police, medical, court, or agency records if they exist",
        zh: "如有，提供警察、医疗、法院或机关记录",
        es: "Registros policiales, médicos, judiciales o de agencias si existen"
      },
      {
        en: "Proof of residence and identity in the United States",
        zh: "在美国的居住与身份证明",
        es: "Prueba de residencia e identidad en Estados Unidos"
      },
      {
        en: "Any prior immigration filings, notices, or court papers",
        zh: "任何过往移民申请、通知或法院文件",
        es: "Cualquier presentación, aviso o documento judicial migratorio anterior"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      }
    ],
    related: [
      "u-visa",
      "vawa",
      "deportation-defense"
    ]
  },
  {
    slug: "u-visa",
    categoryId: "humanitarian",
    badge: {
      en: "I-918",
      zh: "I-918",
      es: "I-918"
    },
    title: {
      en: "U Visa",
      zh: "U 签证（受害者保护）",
      es: "Visa U"
    },
    card: {
      en: "A visa for certain victims of qualifying crimes who help law enforcement.",
      zh: "为协助执法的某些合格犯罪受害人提供的签证。",
      es: "Una visa para ciertas víctimas de delitos que califican y que ayudan a las autoridades."
    },
    intro: {
      en: "A U visa requires a qualifying crime, harm, and a certification from a law-enforcement or similar agency. Annual visa numbers are limited, so timing and the certification request both matter.",
      zh: "U 签证需要合格犯罪、所受伤害，以及执法或类似机关出具的证明。每年签证名额有限，因此时间与证明申请都很重要。",
      es: "Una visa U exige un delito que califica, daño y una certificación de una agencia policial o similar. Los números anuales de visa son limitados, así que el momento y la solicitud de certificación importan."
    },
    qualify: [
      {
        en: "Your facts may fit this form of protection or temporary relief.",
        zh: "您的事实可能符合这种保护或临时救济。",
        es: "Sus hechos pueden encajar en esta forma de protección o alivio temporal."
      },
      {
        en: "You can describe what happened and gather supporting records.",
        zh: "您能说明发生了什么，并收集支持记录。",
        es: "Puede describir lo que ocurrió y reunir registros de apoyo."
      },
      {
        en: "Filing windows, age rules, or country designations may apply and need a current check.",
        zh: "申请窗口、年龄规则或国家指定可能适用，需要按现行规定核对。",
        es: "Pueden aplicar ventanas de presentación, reglas de edad o designaciones de país, y deben revisarse según las reglas vigentes."
      },
      {
        en: "A related court case, police report, or family situation may affect the filing.",
        zh: "相关法院案件、警察报告或家庭情况可能影响申请。",
        es: "Un caso judicial relacionado, un informe policial o una situación familiar puede afectar la presentación."
      }
    ],
    process: [
      {
        en: "Confirm that this form of relief is available under current rules.",
        zh: "确认按现行规则这种救济是否可用。",
        es: "Confirme que esta forma de alivio está disponible según las reglas vigentes."
      },
      {
        en: "Collect identity records, a timeline, and supporting evidence.",
        zh: "收集身份记录、时间线与支持证据。",
        es: "Reúna registros de identidad, una cronología y pruebas de apoyo."
      },
      {
        en: "Prepare the application and any required certification or court finding.",
        zh: "准备申请以及任何所需的证明或法院认定。",
        es: "Prepare la solicitud y cualquier certificación o hallazgo judicial requerido."
      },
      {
        en: "File with the correct agency or court and keep every receipt.",
        zh: "向正确的机关或法院递交，并保留每一份收据。",
        es: "Presente ante la agencia o el tribunal correcto y conserve cada recibo."
      },
      {
        en: "Prepare for biometrics, an interview, or a hearing if one is scheduled.",
        zh: "如已安排，准备生物识别、面谈或听证。",
        es: "Prepárese para biométricos, una entrevista o una audiencia si se programa una."
      }
    ],
    documents: [
      {
        en: "Passport, birth certificate, and any U.S. identity documents",
        zh: "护照、出生证明及任何美国身份证件",
        es: "Pasaporte, acta de nacimiento y cualquier documento de identidad de EE. UU."
      },
      {
        en: "A written timeline of the events that support the case",
        zh: "支持案件的事件书面时间线",
        es: "Una cronología escrita de los hechos que sostienen el caso"
      },
      {
        en: "Police reports and any request for a law-enforcement certification",
        zh: "警察报告以及任何执法证明申请",
        es: "Informes policiales y cualquier solicitud de certificación policial"
      },
      {
        en: "Proof of residence and identity in the United States",
        zh: "在美国的居住与身份证明",
        es: "Prueba de residencia e identidad en Estados Unidos"
      },
      {
        en: "Any prior immigration filings, notices, or court papers",
        zh: "任何过往移民申请、通知或法院文件",
        es: "Cualquier presentación, aviso o documento judicial migratorio anterior"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      }
    ],
    related: [
      "vawa",
      "asylum",
      "sijs"
    ]
  },
  {
    slug: "vawa",
    categoryId: "humanitarian",
    badge: {
      en: "I-360",
      zh: "I-360",
      es: "I-360"
    },
    title: {
      en: "VAWA",
      zh: "VAWA 家暴受害者绿卡",
      es: "VAWA"
    },
    card: {
      en: "A self-petition path for certain spouses, children, or parents abused by a U.S. citizen or permanent resident.",
      zh: "为遭受美国公民或永久居民虐待的某些配偶、子女或父母提供的自行申请路径。",
      es: "Un camino de autopetición para ciertos cónyuges, hijos o padres maltratados por un ciudadano o residente permanente de EE. UU."
    },
    intro: {
      en: "VAWA lets some abused family members petition without the abuser’s help. The case needs proof of the relationship, the abuse, and the other statutory elements. Safety planning comes first.",
      zh: "VAWA 允许部分受虐家庭成员在没有施虐者协助的情况下自行申请。案件需要关系、虐待及其他法定要件的证明。安全安排优先。",
      es: "VAWA permite que algunos familiares maltratados presenten una petición sin la ayuda del agresor. El caso necesita prueba de la relación, del abuso y de los demás elementos legales. La planificación de seguridad va primero."
    },
    qualify: [
      {
        en: "Your facts may fit this form of protection or temporary relief.",
        zh: "您的事实可能符合这种保护或临时救济。",
        es: "Sus hechos pueden encajar en esta forma de protección o alivio temporal."
      },
      {
        en: "You can describe what happened and gather supporting records.",
        zh: "您能说明发生了什么，并收集支持记录。",
        es: "Puede describir lo que ocurrió y reunir registros de apoyo."
      },
      {
        en: "Filing windows, age rules, or country designations may apply and need a current check.",
        zh: "申请窗口、年龄规则或国家指定可能适用，需要按现行规定核对。",
        es: "Pueden aplicar ventanas de presentación, reglas de edad o designaciones de país, y deben revisarse según las reglas vigentes."
      },
      {
        en: "A related court case, police report, or family situation may affect the filing.",
        zh: "相关法院案件、警察报告或家庭情况可能影响申请。",
        es: "Un caso judicial relacionado, un informe policial o una situación familiar puede afectar la presentación."
      }
    ],
    process: [
      {
        en: "Confirm that this form of relief is available under current rules.",
        zh: "确认按现行规则这种救济是否可用。",
        es: "Confirme que esta forma de alivio está disponible según las reglas vigentes."
      },
      {
        en: "Collect identity records, a timeline, and supporting evidence.",
        zh: "收集身份记录、时间线与支持证据。",
        es: "Reúna registros de identidad, una cronología y pruebas de apoyo."
      },
      {
        en: "Prepare the application and any required certification or court finding.",
        zh: "准备申请以及任何所需的证明或法院认定。",
        es: "Prepare la solicitud y cualquier certificación o hallazgo judicial requerido."
      },
      {
        en: "File with the correct agency or court and keep every receipt.",
        zh: "向正确的机关或法院递交，并保留每一份收据。",
        es: "Presente ante la agencia o el tribunal correcto y conserve cada recibo."
      },
      {
        en: "Prepare for biometrics, an interview, or a hearing if one is scheduled.",
        zh: "如已安排，准备生物识别、面谈或听证。",
        es: "Prepárese para biométricos, una entrevista o una audiencia si se programa una."
      }
    ],
    documents: [
      {
        en: "Passport, birth certificate, and any U.S. identity documents",
        zh: "护照、出生证明及任何美国身份证件",
        es: "Pasaporte, acta de nacimiento y cualquier documento de identidad de EE. UU."
      },
      {
        en: "A written timeline of the events that support the case",
        zh: "支持案件的事件书面时间线",
        es: "Una cronología escrita de los hechos que sostienen el caso"
      },
      {
        en: "Police, medical, court, or agency records if they exist",
        zh: "如有，提供警察、医疗、法院或机关记录",
        es: "Registros policiales, médicos, judiciales o de agencias si existen"
      },
      {
        en: "Proof of residence and identity in the United States",
        zh: "在美国的居住与身份证明",
        es: "Prueba de residencia e identidad en Estados Unidos"
      },
      {
        en: "Any prior immigration filings, notices, or court papers",
        zh: "任何过往移民申请、通知或法院文件",
        es: "Cualquier presentación, aviso o documento judicial migratorio anterior"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      }
    ],
    related: [
      "u-visa",
      "asylum",
      "family-petitions"
    ]
  },
  {
    slug: "sijs",
    categoryId: "humanitarian",
    badge: {
      en: "I-360",
      zh: "I-360",
      es: "I-360"
    },
    title: {
      en: "SIJS",
      zh: "SIJS 特殊青少年移民",
      es: "SIJS"
    },
    card: {
      en: "Special Immigrant Juvenile Status for certain young people who need state-court findings and a later immigration filing.",
      zh: "为需要州法院认定并随后提出移民申请的某些青少年提供的特殊移民青少年身份。",
      es: "Estatus Especial de Inmigrante Juvenil para ciertos jóvenes que necesitan hallazgos de un tribunal estatal y una presentación migratoria posterior."
    },
    intro: {
      en: "SIJS usually starts in a state court that can make the required findings about care and reunification. After those findings, Form I-360 is filed with USCIS. Age and court rules vary, so the timeline should be checked early.",
      zh: "SIJS 通常从能够就照护与团聚作出所需认定的州法院开始。作出这些认定后，向 USCIS 递交 I-360 表。年龄与法院规则各不相同，因此应尽早核对时间线。",
      es: "SIJS suele comenzar en un tribunal estatal que puede hacer los hallazgos requeridos sobre cuidado y reunificación. Después de esos hallazgos, se presenta el Formulario I-360 ante USCIS. La edad y las reglas del tribunal varían, así que la cronología debe revisarse pronto."
    },
    qualify: [
      {
        en: "Your facts may fit this form of protection or temporary relief.",
        zh: "您的事实可能符合这种保护或临时救济。",
        es: "Sus hechos pueden encajar en esta forma de protección o alivio temporal."
      },
      {
        en: "You can describe what happened and gather supporting records.",
        zh: "您能说明发生了什么，并收集支持记录。",
        es: "Puede describir lo que ocurrió y reunir registros de apoyo."
      },
      {
        en: "Filing windows, age rules, or country designations may apply and need a current check.",
        zh: "申请窗口、年龄规则或国家指定可能适用，需要按现行规定核对。",
        es: "Pueden aplicar ventanas de presentación, reglas de edad o designaciones de país, y deben revisarse según las reglas vigentes."
      },
      {
        en: "A related court case, police report, or family situation may affect the filing.",
        zh: "相关法院案件、警察报告或家庭情况可能影响申请。",
        es: "Un caso judicial relacionado, un informe policial o una situación familiar puede afectar la presentación."
      }
    ],
    process: [
      {
        en: "Identify the state court that can make the required findings and check age rules.",
        zh: "确定能够作出所需认定的州法院，并核对年龄规则。",
        es: "Identifique el tribunal estatal que puede hacer los hallazgos requeridos y revise las reglas de edad."
      },
      {
        en: "Collect identity records, a timeline, and supporting evidence.",
        zh: "收集身份记录、时间线与支持证据。",
        es: "Reúna registros de identidad, una cronología y pruebas de apoyo."
      },
      {
        en: "Prepare the application and any required certification or court finding.",
        zh: "准备申请以及任何所需的证明或法院认定。",
        es: "Prepare la solicitud y cualquier certificación o hallazgo judicial requerido."
      },
      {
        en: "File with the correct agency or court and keep every receipt.",
        zh: "向正确的机关或法院递交，并保留每一份收据。",
        es: "Presente ante la agencia o el tribunal correcto y conserve cada recibo."
      },
      {
        en: "Prepare for biometrics, an interview, or a hearing if one is scheduled.",
        zh: "如已安排，准备生物识别、面谈或听证。",
        es: "Prepárese para biométricos, una entrevista o una audiencia si se programa una."
      }
    ],
    documents: [
      {
        en: "Passport, birth certificate, and any U.S. identity documents",
        zh: "护照、出生证明及任何美国身份证件",
        es: "Pasaporte, acta de nacimiento y cualquier documento de identidad de EE. UU."
      },
      {
        en: "A written timeline of the events that support the case",
        zh: "支持案件的事件书面时间线",
        es: "Una cronología escrita de los hechos que sostienen el caso"
      },
      {
        en: "Police, medical, court, or agency records if they exist",
        zh: "如有，提供警察、医疗、法院或机关记录",
        es: "Registros policiales, médicos, judiciales o de agencias si existen"
      },
      {
        en: "Proof of residence and identity in the United States",
        zh: "在美国的居住与身份证明",
        es: "Prueba de residencia e identidad en Estados Unidos"
      },
      {
        en: "Any prior immigration filings, notices, or court papers",
        zh: "任何过往移民申请、通知或法院文件",
        es: "Cualquier presentación, aviso o documento judicial migratorio anterior"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      }
    ],
    related: [
      "asylum",
      "u-visa",
      "green-card"
    ]
  },
  {
    slug: "tps",
    categoryId: "humanitarian",
    badge: {
      en: "I-821",
      zh: "I-821",
      es: "I-821"
    },
    title: {
      en: "TPS",
      zh: "TPS 临时保护身份",
      es: "TPS"
    },
    card: {
      en: "Temporary Protected Status for eligible nationals of countries currently designated by the government.",
      zh: "为目前获政府指定国家的合格国民提供的临时保护身份。",
      es: "Estatus de Protección Temporal para nacionales elegibles de países actualmente designados por el gobierno."
    },
    intro: {
      en: "TPS depends on a current country designation and on the person’s nationality, residence, and filing window. Designations and registration periods change. Confirm the current Federal Register notice before filing.",
      zh: "TPS 取决于当前的国家指定，以及当事人的国籍、居住与申请窗口。指定与登记期会变化。递交前请确认现行《联邦公报》通知。",
      es: "TPS depende de una designación vigente del país y de la nacionalidad, residencia y ventana de presentación de la persona. Las designaciones y los períodos de registro cambian. Confirme el aviso vigente del Federal Register antes de presentar."
    },
    qualify: [
      {
        en: "Your facts may fit this form of protection or temporary relief.",
        zh: "您的事实可能符合这种保护或临时救济。",
        es: "Sus hechos pueden encajar en esta forma de protección o alivio temporal."
      },
      {
        en: "You can describe what happened and gather supporting records.",
        zh: "您能说明发生了什么，并收集支持记录。",
        es: "Puede describir lo que ocurrió y reunir registros de apoyo."
      },
      {
        en: "Filing windows, age rules, or country designations may apply and need a current check.",
        zh: "申请窗口、年龄规则或国家指定可能适用，需要按现行规定核对。",
        es: "Pueden aplicar ventanas de presentación, reglas de edad o designaciones de país, y deben revisarse según las reglas vigentes."
      },
      {
        en: "A related court case, police report, or family situation may affect the filing.",
        zh: "相关法院案件、警察报告或家庭情况可能影响申请。",
        es: "Un caso judicial relacionado, un informe policial o una situación familiar puede afectar la presentación."
      }
    ],
    process: [
      {
        en: "Confirm that the country is currently designated and that a filing window is open.",
        zh: "确认该国目前已被指定，且申请窗口开放。",
        es: "Confirme que el país está designado actualmente y que hay una ventana de presentación abierta."
      },
      {
        en: "Collect identity records, a timeline, and supporting evidence.",
        zh: "收集身份记录、时间线与支持证据。",
        es: "Reúna registros de identidad, una cronología y pruebas de apoyo."
      },
      {
        en: "Prepare the application and any required certification or court finding.",
        zh: "准备申请以及任何所需的证明或法院认定。",
        es: "Prepare la solicitud y cualquier certificación o hallazgo judicial requerido."
      },
      {
        en: "File with the correct agency or court and keep every receipt.",
        zh: "向正确的机关或法院递交，并保留每一份收据。",
        es: "Presente ante la agencia o el tribunal correcto y conserve cada recibo."
      },
      {
        en: "Prepare for biometrics, an interview, or a hearing if one is scheduled.",
        zh: "如已安排，准备生物识别、面谈或听证。",
        es: "Prepárese para biométricos, una entrevista o una audiencia si se programa una."
      }
    ],
    documents: [
      {
        en: "Passport, birth certificate, and any U.S. identity documents",
        zh: "护照、出生证明及任何美国身份证件",
        es: "Pasaporte, acta de nacimiento y cualquier documento de identidad de EE. UU."
      },
      {
        en: "A written timeline of the events that support the case",
        zh: "支持案件的事件书面时间线",
        es: "Una cronología escrita de los hechos que sostienen el caso"
      },
      {
        en: "Police, medical, court, or agency records if they exist",
        zh: "如有，提供警察、医疗、法院或机关记录",
        es: "Registros policiales, médicos, judiciales o de agencias si existen"
      },
      {
        en: "Proof of residence and identity in the United States",
        zh: "在美国的居住与身份证明",
        es: "Prueba de residencia e identidad en Estados Unidos"
      },
      {
        en: "Any prior immigration filings, notices, or court papers",
        zh: "任何过往移民申请、通知或法院文件",
        es: "Cualquier presentación, aviso o documento judicial migratorio anterior"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      }
    ],
    related: [
      "daca",
      "asylum",
      "green-card"
    ]
  },
  {
    slug: "daca",
    categoryId: "humanitarian",
    badge: {
      en: "I-821D",
      zh: "I-821D",
      es: "I-821D"
    },
    title: {
      en: "DACA",
      zh: "DACA 幼年抵美暂缓递解",
      es: "DACA"
    },
    card: {
      en: "Deferred Action for Childhood Arrivals, when current agency rules allow a request or a renewal.",
      zh: "童年抵美者暂缓递解，在现行机关规则允许提出申请或更新时办理。",
      es: "Acción Diferida para los Llegados en la Infancia, cuando las reglas vigentes de la agencia permiten una solicitud o una renovación."
    },
    intro: {
      en: "DACA is a discretionary program. Whether USCIS is accepting new requests or only renewals can change because of court orders and agency policy. Check current USCIS instructions before preparing a filing.",
      zh: "DACA 是一项酌情项目。USCIS 是接受新申请还是仅接受更新，可能因法院命令与机关政策而变化。准备递交前请查阅 USCIS 现行说明。",
      es: "DACA es un programa discrecional. Si USCIS acepta solicitudes nuevas o solo renovaciones puede cambiar por órdenes judiciales y política de la agencia. Revise las instrucciones vigentes de USCIS antes de preparar una presentación."
    },
    qualify: [
      {
        en: "Your facts may fit this form of protection or temporary relief.",
        zh: "您的事实可能符合这种保护或临时救济。",
        es: "Sus hechos pueden encajar en esta forma de protección o alivio temporal."
      },
      {
        en: "You can describe what happened and gather supporting records.",
        zh: "您能说明发生了什么，并收集支持记录。",
        es: "Puede describir lo que ocurrió y reunir registros de apoyo."
      },
      {
        en: "Filing windows, age rules, or country designations may apply and need a current check.",
        zh: "申请窗口、年龄规则或国家指定可能适用，需要按现行规定核对。",
        es: "Pueden aplicar ventanas de presentación, reglas de edad o designaciones de país, y deben revisarse según las reglas vigentes."
      },
      {
        en: "A related court case, police report, or family situation may affect the filing.",
        zh: "相关法院案件、警察报告或家庭情况可能影响申请。",
        es: "Un caso judicial relacionado, un informe policial o una situación familiar puede afectar la presentación."
      }
    ],
    process: [
      {
        en: "Check current USCIS instructions on whether new requests or renewals are being accepted.",
        zh: "查阅 USCIS 现行说明，确认目前接受新申请还是更新。",
        es: "Revise las instrucciones vigentes de USCIS sobre si se aceptan solicitudes nuevas o renovaciones."
      },
      {
        en: "Collect identity records, a timeline, and supporting evidence.",
        zh: "收集身份记录、时间线与支持证据。",
        es: "Reúna registros de identidad, una cronología y pruebas de apoyo."
      },
      {
        en: "Prepare the application and any required certification or court finding.",
        zh: "准备申请以及任何所需的证明或法院认定。",
        es: "Prepare la solicitud y cualquier certificación o hallazgo judicial requerido."
      },
      {
        en: "File with the correct agency or court and keep every receipt.",
        zh: "向正确的机关或法院递交，并保留每一份收据。",
        es: "Presente ante la agencia o el tribunal correcto y conserve cada recibo."
      },
      {
        en: "Prepare for biometrics, an interview, or a hearing if one is scheduled.",
        zh: "如已安排，准备生物识别、面谈或听证。",
        es: "Prepárese para biométricos, una entrevista o una audiencia si se programa una."
      }
    ],
    documents: [
      {
        en: "Passport, birth certificate, and any U.S. identity documents",
        zh: "护照、出生证明及任何美国身份证件",
        es: "Pasaporte, acta de nacimiento y cualquier documento de identidad de EE. UU."
      },
      {
        en: "A written timeline of the events that support the case",
        zh: "支持案件的事件书面时间线",
        es: "Una cronología escrita de los hechos que sostienen el caso"
      },
      {
        en: "Police, medical, court, or agency records if they exist",
        zh: "如有，提供警察、医疗、法院或机关记录",
        es: "Registros policiales, médicos, judiciales o de agencias si existen"
      },
      {
        en: "Proof of residence and identity in the United States",
        zh: "在美国的居住与身份证明",
        es: "Prueba de residencia e identidad en Estados Unidos"
      },
      {
        en: "Any prior immigration filings, notices, or court papers",
        zh: "任何过往移民申请、通知或法院文件",
        es: "Cualquier presentación, aviso o documento judicial migratorio anterior"
      },
      {
        en: "Certified English translations of foreign documents",
        zh: "外文文件的认证英译",
        es: "Traducciones certificadas al inglés de documentos extranjeros"
      }
    ],
    related: [
      "tps",
      "asylum",
      "green-card"
    ]
  },
  {
    slug: "habeas-corpus",
    categoryId: "federal-litigation",
    badge: {
      en: "§ 2241",
      zh: "§ 2241",
      es: "§ 2241"
    },
    title: {
      en: "Habeas Corpus",
      zh: "人身保护令",
      es: "Hábeas corpus"
    },
    card: {
      en: "A federal petition that can challenge immigration detention when other remedies are unavailable or inadequate.",
      zh: "当其他救济不可用或不充分时，可挑战移民羁押的联邦申请。",
      es: "Una petición federal que puede impugnar una detención migratoria cuando otros remedios no están disponibles o son insuficientes."
    },
    intro: {
      en: "A habeas petition asks a federal court to review whether detention is lawful. It is not a substitute for every immigration filing. Venue, custody, and timing rules matter, and the petition does not itself grant a visa or a green card.",
      zh: "人身保护令申请请求联邦法院审查羁押是否合法。它不能替代每一项移民申请。管辖、羁押与时间规则都很重要，该申请本身也不授予签证或绿卡。",
      es: "Una petición de hábeas corpus pide a un tribunal federal que revise si la detención es legal. No sustituye todas las presentaciones migratorias. Las reglas de competencia, custodia y plazos importan, y la petición no otorga por sí sola una visa ni una residencia."
    },
    qualify: [
      {
        en: "A person is detained and bond is unavailable, denied, or not a realistic remedy.",
        zh: "当事人被羁押，且保释不可用、被拒，或并非现实救济。",
        es: "Una persona está detenida y la fianza no está disponible, fue negada o no es un remedio realista."
      },
      {
        en: "The detention may raise a legal question a federal court can hear.",
        zh: "该羁押可能提出联邦法院可以审理的法律问题。",
        es: "La detención puede plantear una cuestión legal que un tribunal federal puede conocer."
      },
      {
        en: "You know, or can find, the detention location and A-number.",
        zh: "您知道或可以查到羁押地点与 A 号码。",
        es: "Sabe, o puede encontrar, el lugar de detención y el número A."
      },
      {
        en: "Other immigration filings may still be needed alongside the federal case.",
        zh: "联邦案件之外，可能仍需其他移民申请。",
        es: "Además del caso federal, aún pueden hacer falta otras presentaciones migratorias."
      }
    ],
    process: [
      {
        en: "Confirm custody, location, and the legal basis claimed for detention.",
        zh: "确认羁押、地点以及所主张的羁押法律依据。",
        es: "Confirme la custodia, el lugar y la base legal alegada para la detención."
      },
      {
        en: "Review bond history, removal orders, and any pending immigration case.",
        zh: "审查保释经过、递解令以及任何待决移民案件。",
        es: "Revise el historial de fianza, las órdenes de expulsión y cualquier caso migratorio pendiente."
      },
      {
        en: "Identify the proper federal court and the relief the petition will request.",
        zh: "确定适当的联邦法院以及申请将请求的救济。",
        es: "Identifique el tribunal federal adecuado y el alivio que pedirá la petición."
      },
      {
        en: "File the petition and any request for emergency relief the facts support.",
        zh: "递交申请以及事实支持的任何紧急救济请求。",
        es: "Presente la petición y cualquier solicitud de alivio de emergencia que los hechos sostengan."
      },
      {
        en: "Coordinate the federal case with any immigration-court or agency matter.",
        zh: "将联邦案件与任何移民法庭或机关事务协调。",
        es: "Coordine el caso federal con cualquier asunto del tribunal de inmigración o de una agencia."
      }
    ],
    documents: [
      {
        en: "A-number, detention location, and custody papers",
        zh: "A 号码、羁押地点与羁押文件",
        es: "Número A, lugar de detención y documentos de custodia"
      },
      {
        en: "Notice to Appear, removal orders, and bond decisions",
        zh: "出庭通知、递解令与保释决定",
        es: "Notificación de Comparecencia, órdenes de expulsión y decisiones de fianza"
      },
      {
        en: "Passport and identity documents",
        zh: "护照与身份证件",
        es: "Pasaporte y documentos de identidad"
      },
      {
        en: "Medical or other records if they bear on continued detention",
        zh: "如与继续羁押有关，提供医疗或其他记录",
        es: "Registros médicos u otros si se relacionan con la detención continua"
      },
      {
        en: "Any prior federal or Board decisions",
        zh: "任何先前的联邦或委员会决定",
        es: "Cualquier decisión federal o de la Junta anterior"
      }
    ],
    related: [
      "immigration-bonds",
      "mandamus-lawsuits",
      "deportation-defense"
    ]
  },
  {
    slug: "mandamus-lawsuits",
    categoryId: "federal-litigation",
    badge: {
      en: "§ 1361",
      zh: "§ 1361",
      es: "§ 1361"
    },
    title: {
      en: "Mandamus Lawsuits",
      zh: "催办令诉讼",
      es: "Demandas de mandamus"
    },
    card: {
      en: "A federal lawsuit that asks a court to order an agency to decide a long-delayed immigration case.",
      zh: "请求法院命令机关对长期拖延的移民案件作出决定的联邦诉讼。",
      es: "Una demanda federal que pide a un tribunal que ordene a una agencia decidir un caso migratorio largamente demorado."
    },
    intro: {
      en: "Mandamus and related Administrative Procedure Act claims can ask a federal court to compel action on an unreasonable delay. A lawsuit can seek a decision; it cannot force the agency to approve the underlying case.",
      zh: "强制令及相关行政程序法请求，可要求联邦法院就不当拖延强制采取行动。诉讼可以寻求作出决定，但不能强制机关批准基础案件。",
      es: "Las demandas de mandamus y las reclamaciones relacionadas de la Ley de Procedimiento Administrativo pueden pedir a un tribunal federal que obligue a actuar ante una demora irrazonable. Una demanda puede buscar una decisión; no puede obligar a la agencia a aprobar el caso de base."
    },
    qualify: [
      {
        en: "An immigration application or petition has been pending well beyond normal processing.",
        zh: "一项移民申请或请求的审理时间明显超出正常进度。",
        es: "Una solicitud o petición migratoria lleva pendiente mucho más allá del trámite normal."
      },
      {
        en: "You have receipt notices and a record of inquiries that went unanswered or unresolved.",
        zh: "您有收据通知，以及未获答复或未解决的查询记录。",
        es: "Tiene avisos de recibo y un registro de consultas que no se respondieron o no se resolvieron."
      },
      {
        en: "The delay is causing a concrete problem, such as a stalled work permit or family separation.",
        zh: "拖延正在造成具体问题，例如工作许可停滞或家庭分离。",
        es: "La demora está causando un problema concreto, como un permiso de trabajo detenido o una separación familiar."
      },
      {
        en: "You understand that a court order to decide is not an order to approve.",
        zh: "您理解法院命令作出决定，并不等于命令批准。",
        es: "Entiende que una orden judicial de decidir no es una orden de aprobar."
      }
    ],
    process: [
      {
        en: "Collect receipts, processing-time records, and inquiry history.",
        zh: "收集收据、审理时间记录与查询历史。",
        es: "Reúna recibos, registros de tiempos de trámite e historial de consultas."
      },
      {
        en: "Confirm that the delay is unreasonable on these facts.",
        zh: "确认就这些事实而言拖延并不合理。",
        es: "Confirme que la demora es irrazonable según estos hechos."
      },
      {
        en: "Prepare the federal complaint and identify the agency defendants.",
        zh: "准备联邦起诉状，并确定作为被告的机关。",
        es: "Prepare la demanda federal e identifique a las agencias demandadas."
      },
      {
        en: "File in the proper district court and serve the government.",
        zh: "向适当的地区法院起诉并送达政府。",
        es: "Presente en el tribunal de distrito adecuado y notifique al gobierno."
      },
      {
        en: "If the agency acts, review the decision and any remaining immigration steps.",
        zh: "如机关采取行动，审查该决定以及任何剩余移民步骤。",
        es: "Si la agencia actúa, revise la decisión y cualquier paso migratorio restante."
      }
    ],
    documents: [
      {
        en: "USCIS or other agency receipt notices",
        zh: "USCIS 或其他机关的收据通知",
        es: "Avisos de recibo de USCIS u otra agencia"
      },
      {
        en: "The underlying application or petition and supporting filings",
        zh: "基础申请或请求及支持材料",
        es: "La solicitud o petición de base y las presentaciones de apoyo"
      },
      {
        en: "Records of service requests, emails, or congressional inquiries",
        zh: "服务请求、邮件或国会查询的记录",
        es: "Registros de solicitudes de servicio, correos o consultas congresionales"
      },
      {
        en: "Current processing-time printouts for the form and office",
        zh: "该表格与办公室的当前审理时间打印件",
        es: "Impresiones de los tiempos de trámite actuales del formulario y la oficina"
      },
      {
        en: "Proof of harm caused by the delay",
        zh: "拖延造成损害的证明",
        es: "Prueba del daño causado por la demora"
      }
    ],
    related: [
      "habeas-corpus",
      "petition-for-review",
      "green-card"
    ]
  },
  {
    slug: "petition-for-review",
    categoryId: "federal-litigation",
    badge: {
      en: "9th Cir.",
      zh: "9th Cir.",
      es: "9th Cir."
    },
    title: {
      en: "Petition for Review",
      zh: "联邦巡回法院复审",
      es: "Petición de revisión"
    },
    card: {
      en: "A federal appeals-court petition that asks for review of a final Board of Immigration Appeals order.",
      zh: "请求联邦上诉法院复审移民上诉委员会最终命令的申请。",
      es: "Una petición ante un tribunal federal de apelaciones que pide revisar una orden final de la Junta de Apelaciones de Inmigración."
    },
    intro: {
      en: "A petition for review asks a U.S. court of appeals to review a final removal order. The filing deadline is short. The court reviews the administrative record; it does not hold a new trial.",
      zh: "复审申请请求美国上诉法院审查最终递解令。递交期限很短。法院审查行政案卷，不会重新开庭审理。",
      es: "Una petición de revisión pide a un tribunal de apelaciones de EE. UU. que revise una orden final de expulsión. El plazo de presentación es corto. El tribunal revisa el expediente administrativo; no celebra un nuevo juicio."
    },
    qualify: [
      {
        en: "The Board of Immigration Appeals issued a final order you want reviewed.",
        zh: "移民上诉委员会作出了您希望复审的最终命令。",
        es: "La Junta de Apelaciones de Inmigración emitió una orden final que usted quiere que se revise."
      },
      {
        en: "The petition deadline has not passed, or you need to confirm the deadline that applies.",
        zh: "申请期限尚未届满，或您需要确认适用的期限。",
        es: "El plazo de la petición no ha vencido, o necesita confirmar el plazo que aplica."
      },
      {
        en: "The case may belong in the Ninth Circuit or another circuit, depending on the immigration-court location.",
        zh: "视移民法庭地点，案件可能属于第九巡回法院或其他巡回法院。",
        es: "El caso puede corresponder al Noveno Circuito u otro circuito, según la ubicación del tribunal de inmigración."
      },
      {
        en: "You understand the court reviews the existing record rather than taking new testimony.",
        zh: "您理解法院审查现有案卷，而不是听取新的证词。",
        es: "Entiende que el tribunal revisa el expediente existente en lugar de tomar nuevo testimonio."
      }
    ],
    process: [
      {
        en: "Confirm the Board decision date and the petition deadline.",
        zh: "确认委员会决定日期与申请期限。",
        es: "Confirme la fecha de la decisión de la Junta y el plazo de la petición."
      },
      {
        en: "Identify the correct court of appeals and any stay request that may be needed.",
        zh: "确定正确的上诉法院以及可能需要的任何暂缓执行请求。",
        es: "Identifique el tribunal de apelaciones correcto y cualquier solicitud de suspensión que pueda hacer falta."
      },
      {
        en: "File the petition for review and pay or seek a waiver of the fee.",
        zh: "递交复审申请，并缴费或申请免除费用。",
        es: "Presente la petición de revisión y pague o solicite la exención de la tarifa."
      },
      {
        en: "Review the administrative record and file the opening brief.",
        zh: "审阅行政案卷并递交开庭陈述。",
        es: "Revise el expediente administrativo y presente el escrito inicial."
      },
      {
        en: "Track the briefing schedule and any oral-argument notice.",
        zh: "跟踪书面陈述时间表以及任何口头辩论通知。",
        es: "Siga el calendario de escritos y cualquier aviso de alegato oral."
      }
    ],
    documents: [
      {
        en: "Board of Immigration Appeals decision",
        zh: "移民上诉委员会决定",
        es: "Decisión de la Junta de Apelaciones de Inmigración"
      },
      {
        en: "Immigration judge decision and hearing record",
        zh: "移民法官决定与听证记录",
        es: "Decisión del juez de inmigración y expediente de la audiencia"
      },
      {
        en: "Notice to Appear and the applications that were filed",
        zh: "出庭通知及已递交的申请",
        es: "Notificación de Comparecencia y las solicitudes que se presentaron"
      },
      {
        en: "Proof of the decision mailing or service date",
        zh: "决定邮寄或送达日期的证明",
        es: "Prueba de la fecha de envío o notificación de la decisión"
      },
      {
        en: "Any stay papers if removal is imminent",
        zh: "如递解迫近，提供任何暂缓执行文件",
        es: "Cualquier documento de suspensión si la expulsión es inminente"
      }
    ],
    related: [
      "immigration-appeals",
      "habeas-corpus",
      "mandamus-lawsuits"
    ]
  },
  {
    slug: "car-accidents",
    categoryId: "personal-injury",
    badge: {
      en: "Contingency",
      zh: "风险代理",
      es: "Contingencia"
    },
    title: {
      en: "Car Accident Injuries",
      zh: "车祸理赔",
      es: "Accidentes automovilísticos"
    },
    card: {
      en: "Injury claims after a vehicle collision. The attorney fee is a contingency fee: no attorney fee unless there is a recovery.",
      zh: "车辆碰撞后的人身伤害索赔。律师费为风险代理：除非追回赔偿，否则不收取律师费。",
      es: "Reclamos por lesiones después de un choque de vehículos. Los honorarios del abogado son de contingencia: no hay honorarios de abogado salvo que haya una recuperación."
    },
    intro: {
      en: "A car-accident claim looks at fault, injuries, insurance, and deadlines. California has filing periods that can be shorter if a public entity is involved. This page is general information and does not promise a recovery or a particular amount.",
      zh: "车祸索赔关注过错、伤情、保险与期限。如涉及公共实体，加州的起诉期限可能更短。本页仅供一般参考，不承诺追回赔偿或特定金额。",
      es: "Un reclamo por accidente de auto examina la culpa, las lesiones, el seguro y los plazos. California tiene períodos de presentación que pueden ser más cortos si interviene una entidad pública. Esta página es información general y no promete una recuperación ni una cantidad determinada."
    },
    qualify: [
      {
        en: "You were hurt in a vehicle collision and need help reviewing the claim.",
        zh: "您在车辆碰撞中受伤，需要协助审查索赔。",
        es: "Resultó lesionado en un choque de vehículos y necesita ayuda para revisar el reclamo."
      },
      {
        en: "You have medical records, photos, or insurance information from the crash.",
        zh: "您有事故的病历、照片或保险信息。",
        es: "Tiene historiales médicos, fotos o información del seguro del choque."
      },
      {
        en: "A filing deadline may apply, including a shorter period if a public entity was involved.",
        zh: "可能适用起诉期限；如涉及公共实体，期限可能更短。",
        es: "Puede aplicar un plazo de presentación, incluido un período más corto si intervino una entidad pública."
      },
      {
        en: "You understand that a contingency fee depends on a recovery and that no result is promised.",
        zh: "您理解风险代理取决于是否追回赔偿，且不承诺任何结果。",
        es: "Entiende que los honorarios de contingencia dependen de una recuperación y que no se promete ningún resultado."
      }
    ],
    process: [
      {
        en: "Get medical care and keep the records and bills.",
        zh: "就医并保存病历与账单。",
        es: "Busque atención médica y conserve los historiales y las facturas."
      },
      {
        en: "Collect the crash report, photos, insurance details, and witness contacts.",
        zh: "收集事故报告、照片、保险信息与证人联系方式。",
        es: "Reúna el informe del choque, fotos, datos del seguro y contactos de testigos."
      },
      {
        en: "Review fault, coverage, and the deadline that applies to the claim.",
        zh: "审查过错、保险范围以及适用于该索赔的期限。",
        es: "Revise la culpa, la cobertura y el plazo que aplica al reclamo."
      },
      {
        en: "If the office takes the matter, the fee terms are agreed in writing before work begins.",
        zh: "如办公室承接该事项，开始工作前以书面约定收费条款。",
        es: "Si la oficina acepta el asunto, los términos de honorarios se acuerdan por escrito antes de comenzar el trabajo."
      },
      {
        en: "Pursue the claim with the insurer or in court if needed, without promising a result.",
        zh: "在需要时向保险公司或法院推进索赔，但不承诺结果。",
        es: "Impulse el reclamo ante la aseguradora o en el tribunal si hace falta, sin prometer un resultado."
      }
    ],
    documents: [
      {
        en: "Photos of the vehicles, scene, and injuries",
        zh: "车辆、现场与伤情照片",
        es: "Fotos de los vehículos, el lugar y las lesiones"
      },
      {
        en: "Police or crash report, if one was made",
        zh: "如已制作，提供警察或事故报告",
        es: "Informe policial o del choque, si se hizo uno"
      },
      {
        en: "Insurance cards and claim numbers",
        zh: "保险卡与索赔编号",
        es: "Tarjetas de seguro y números de reclamo"
      },
      {
        en: "Medical records, bills, and proof of missed work",
        zh: "病历、账单与误工证明",
        es: "Historiales médicos, facturas y prueba de trabajo perdido"
      },
      {
        en: "Witness names and contact information",
        zh: "证人姓名与联系方式",
        es: "Nombres y datos de contacto de testigos"
      },
      {
        en: "Any letters from insurers",
        zh: "保险公司的任何来信",
        es: "Cualquier carta de las aseguradoras"
      }
    ],
    related: [
      "habeas-corpus",
      "mandamus-lawsuits",
      "asylum"
    ]
  }
];

export function practiceItemBySlug(slug: string): PracticeItem | undefined {
  return practiceItems.find((item) => item.slug === slug);
}

export function practiceCategoryById(id: string): PracticeCategory | undefined {
  return practiceCategories.find((category) => category.id === id);
}

export function practiceItemsInCategory(categoryId: string): PracticeItem[] {
  return practiceItems.filter((item) => item.categoryId === categoryId);
}

export function practiceDetailPath(slug: string): string {
  return `/practice-areas/${slug}/`;
}

