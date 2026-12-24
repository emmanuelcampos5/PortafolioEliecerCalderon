export type AreaSlug =
  | "penal"
  | "civil"
  | "comercial"
  | "administrativo"
  | "familia"
  | "laboral"
  | "constitucional"

export type Area = {
  slug: AreaSlug
  name: string
  summary: string
  headline: string
  intro: string
  situations: string[]
  documents: string[]
  note?: string
  waMessage: string
  topicPhrase: string
}

export const areas: Area[] = [
  {
    slug: "penal",
    name: "Penal",
    summary: "Denuncias, investigaciones, citaciones y defensa en causas penales.",
    headline: "Defensa y orientación en materia penal",
    intro:
      "Una denuncia, una citación del Ministerio Público o una acusación generan dudas y preocupación. Lo primero es saber de qué se le acusa, en qué etapa está el proceso y cuáles son sus derechos. Aquí encontrará una orientación clara y directa para decidir con calma.",
    situations: [
      "Me denunciaron o presenté una denuncia y no sé cómo sigue el proceso.",
      "Recibí una citación del Ministerio Público, del OIJ o de un tribunal penal.",
      "Me detuvieron, me imputaron un delito o me llamaron a declarar.",
      "Soy víctima de un delito y necesito saber cómo continuar.",
      "Tengo una causa penal en trámite y quiero revisar en qué estado está.",
    ],
    documents: [
      "La denuncia, citación, acusación o resolución que haya recibido, con su fecha.",
      "El número de causa o expediente y el despacho o autoridad que lo tramita.",
      "Su relato de los hechos en orden cronológico.",
      "Mensajes, correos, fotografías, videos o testigos que considere relevantes.",
    ],
    note: "Si va a declarar o a firmar un documento, procure contar antes con asesoría. No firme nada que no entienda.",
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un asunto penal.",
    topicPhrase: "materia penal",
  },
  {
    slug: "civil",
    name: "Civil",
    summary: "Deudas, contratos, daños, propiedades y conflictos entre particulares.",
    headline: "Conflictos civiles entre particulares",
    intro:
      "Los asuntos civiles suelen comenzar con un acuerdo que se incumple, una deuda que no se paga o un daño que no se resarce. Revisar a tiempo los documentos y las fechas ayuda a elegir la vía correcta y a evitar que el problema crezca.",
    situations: [
      "Me deben dinero y la otra persona no responde.",
      "Un contrato no se está cumpliendo como se acordó.",
      "Tengo un conflicto por una propiedad, un inmueble o una posesión.",
      "Sufrí un daño o un perjuicio y no me indemnizan.",
      "Necesito revisar, redactar o negociar un contrato civil.",
    ],
    documents: [
      "El contrato, acuerdo o documento donde conste la obligación.",
      "Comprobantes de pago, transferencias, facturas o recibos.",
      "Mensajes, correos y cualquier comunicación con la otra parte.",
      "Datos de identificación de la otra parte y fechas clave.",
    ],
    note: "Conserve los originales y evite modificar documentos firmados.",
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un asunto civil.",
    topicPhrase: "materia civil",
  },
  {
    slug: "comercial",
    name: "Comercial",
    summary: "Empresas, sociedades, contratos y operaciones comerciales.",
    headline: "Asesoría legal para negocios y empresas",
    intro:
      "Un negocio necesita reglas claras para operar con tranquilidad. Ya sea al constituir una sociedad, revisar un contrato o resolver un incumplimiento, conviene tener claridad sobre los derechos, las obligaciones y las pruebas disponibles.",
    situations: [
      "Necesito constituir o revisar una sociedad.",
      "Hay un conflicto entre socios o accionistas.",
      "Un proveedor o un cliente incumplió un contrato.",
      "Necesito revisar o redactar contratos comerciales.",
      "Tengo una deuda comercial pendiente de cobro.",
    ],
    documents: [
      "Cédula jurídica y pacto social de la empresa, si aplica.",
      "Contratos, órdenes de compra, facturas y anexos.",
      "Actas, comunicaciones y estados de cuenta relacionados.",
      "Datos de identificación de la contraparte.",
    ],
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un asunto comercial.",
    topicPhrase: "materia comercial",
  },
  {
    slug: "administrativo",
    name: "Administrativo",
    summary: "Actos, trámites, sanciones y decisiones de instituciones públicas.",
    headline: "Relación con la Administración pública",
    intro:
      "Cuando una institución pública toma una decisión que le afecta, la notificación y su fecha son clave. Los procedimientos administrativos tienen reglas y plazos propios; revisarlos a tiempo puede marcar la diferencia.",
    situations: [
      "Recibí una notificación, una resolución o un acto de una institución pública.",
      "Una entidad pública abrió un procedimiento en mi contra.",
      "Me negaron una solicitud o un derecho que pedí a una institución.",
      "Tengo un contrato o una concesión con una entidad pública.",
      "Quiero impugnar una decisión administrativa y no sé por dónde empezar.",
    ],
    documents: [
      "La notificación o resolución completa, con la fecha en que la recibió.",
      "El número de expediente o trámite, si aparece.",
      "Escritos y solicitudes que ya presentó, con sus comprobantes.",
      "Comunicaciones, pruebas y cualquier documento relacionado.",
    ],
    note: "Los plazos para impugnar actos administrativos pueden ser cortos. Si recibió la notificación hace poco, procure orientación pronto.",
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un asunto administrativo.",
    topicPhrase: "materia administrativa",
  },
  {
    slug: "familia",
    name: "Familia",
    summary: "Divorcios, pensiones, cuidados personales y otros asuntos de familia.",
    headline: "Asuntos de familia, con trato cuidadoso",
    intro:
      "Las decisiones de familia afectan a personas que suelen estar pasando por un momento difícil. Tener información clara sobre las opciones, los documentos y los posibles acuerdos ayuda a tomar decisiones con más calma y a cuidar lo importante.",
    situations: [
      "Necesito divorciarme o separarme.",
      "Hay un conflicto por la pensión alimentaria.",
      "Necesito regular el cuidado personal o las visitas de mis hijos.",
      "Tengo dudas sobre los bienes de la familia.",
      "Necesito gestionar el reconocimiento o la investigación de paternidad.",
    ],
    documents: [
      "Certificados de matrimonio y de nacimiento, según el caso.",
      "Comprobantes de ingresos y gastos de ambas partes, si los tiene.",
      "Acuerdos previos, notificaciones o resoluciones del Juzgado de Familia.",
      "Datos de la otra parte y de los hijos.",
    ],
    note: "Si usted o alguien de su familia está en peligro, llame al 911 de inmediato.",
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un asunto de familia.",
    topicPhrase: "materia de familia",
  },
  {
    slug: "laboral",
    name: "Laboral",
    summary: "Despidos, salarios, prestaciones y conflictos de trabajo.",
    headline: "Derechos y conflictos de trabajo",
    intro:
      "El trabajo es el sustento de muchas familias, y un despido o un pago incumplido desordena todo. Revisar los hechos, las fechas y los documentos básicos permite entender qué opciones existen y cuáles conviene evaluar primero.",
    situations: [
      "Me despidieron y no estoy de acuerdo con el motivo o con lo que me ofrecen.",
      "No me han pagado salarios, aguinaldo u otras prestaciones.",
      "Tengo un conflicto por horarios, funciones o condiciones de trabajo.",
      "Necesito revisar una renuncia o un acuerdo de terminación.",
      "La empresa no reconoce mi relación laboral o mis derechos.",
    ],
    documents: [
      "Contrato de trabajo y cualquier acuerdo escrito.",
      "Carta de despido o renuncia, si existe.",
      "Colillas de pago, comprobantes de depósito y reportes de deducciones.",
      "Mensajes, correos, registros de horario o pruebas de las condiciones de trabajo.",
    ],
    note: "Antes de firmar una renuncia, un recibo o un acuerdo de terminación, pida una copia y procure orientación.",
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un asunto laboral.",
    topicPhrase: "materia laboral",
  },
  {
    slug: "constitucional",
    name: "Constitucional",
    summary: "Protección de derechos fundamentales frente a actuaciones públicas.",
    headline: "Derechos fundamentales y control constitucional",
    intro:
      "Cuando una ley, una omisión o una actuación del Estado afecta sus derechos fundamentales, la Constitución ofrece vías de protección. Identificar el acto, la autoridad responsable y la prueba disponible es el primer paso para saber si su caso puede encaminarse por esa vía.",
    situations: [
      "Considero que una norma o una actuación pública vulnera mis derechos fundamentales.",
      "Una institución pública afectó un derecho mío sin seguir el debido proceso.",
      "Necesito evaluar si un recurso de amparo es la vía adecuada.",
      "Quiero revisar la constitucionalidad de una ley o de su aplicación.",
    ],
    documents: [
      "El acto, la resolución o la actuación que considera lesiva.",
      "La cronología de los hechos y las pruebas disponibles.",
      "Las gestiones previas ante la institución responsable.",
      "Notificaciones, publicaciones o normas relacionadas.",
    ],
    note: "Las acciones constitucionales tienen requisitos y plazos específicos; conviene revisar el asunto cuanto antes.",
    waMessage: "Hola, Lic. Calderón. Necesito orientación sobre un posible asunto constitucional.",
    topicPhrase: "materia constitucional",
  },
]

export function getArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug)
}

export type Situation = {
  id: string
  label: string
  areaSlug: AreaSlug | null
  also?: AreaSlug
  title: string
  lead: string
  bullets: string[]
  waMessage: string
  urgency?: string
}

export const situations: Situation[] = [
  {
    id: "despido",
    label: "Me despidieron",
    areaSlug: "laboral",
    title: "Despido o pagos laborales pendientes",
    lead: "Cuando termina una relación de trabajo, conviene revisar por qué terminó y qué pagos quedaron pendientes. El punto de partida es lo que consta por escrito y lo que usted recuerda con fechas.",
    bullets: [
      "La carta de despido o renuncia, si existe, y la fecha exacta de la terminación.",
      "Contrato, colillas de pago y comprobantes de los últimos meses.",
      "Mensajes o correos sobre el motivo del despido o sobre pagos adeudados.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Me despidieron y necesito orientación sobre mi situación laboral.",
  },
  {
    id: "salario",
    label: "No me pagan lo acordado",
    areaSlug: "laboral",
    title: "Salarios, aguinaldo o prestaciones sin pagar",
    lead: "Si trabajó y no recibió lo acordado, reúna primero la evidencia de la relación laboral y de lo que se adeuda. El cálculo y la vía dependen de cada caso.",
    bullets: [
      "Contrato o acuerdo de trabajo, aunque sea verbal: anote las condiciones.",
      "Colillas de pago, comprobantes de depósito y reportes de deducciones.",
      "Mensajes donde se reconozca la deuda o se prometa el pago.",
    ],
    waMessage:
      "Hola, Lic. Calderón. No me han pagado lo que me corresponde y necesito orientación laboral.",
  },
  {
    id: "divorcio",
    label: "Me quiero divorciar",
    areaSlug: "familia",
    title: "Divorcio o separación",
    lead: "Un divorcio implica decidir sobre bienes, hijos y su cuidado cuando los hay. Antes de iniciar, conviene tener claro el estado del matrimonio y qué acuerdos existen entre las partes.",
    bullets: [
      "Certificado de matrimonio y datos de ambos cónyuges.",
      "Datos de los hijos y su situación actual, si los hay.",
      "Acuerdos o desacuerdos sobre bienes, pensión y cuidados.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Necesito orientación sobre un divorcio o una separación.",
  },
  {
    id: "denuncia",
    label: "Me denunciaron",
    areaSlug: "penal",
    title: "Denuncia o causa penal",
    lead: "Si recibió una denuncia, una citación o una acusación, lo primero es identificar la autoridad que actúa, el número de expediente y la etapa del proceso. No asista ni declare sin saber de qué se le acusa.",
    bullets: [
      "La denuncia, citación o notificación que recibió, con su fecha.",
      "El número de causa o expediente y el despacho que lo tramita.",
      "Su relato de los hechos en orden cronológico y las pruebas que tenga.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Me denunciaron y necesito orientación sobre una causa penal.",
    urgency: "Si la cita o la declaración es pronto, procure orientación cuanto antes.",
  },
  {
    id: "notificacion",
    label: "Recibí una notificación del Estado",
    areaSlug: "administrativo",
    title: "Acto o procedimiento administrativo",
    lead: "Las decisiones de instituciones públicas suelen tener plazos y requisitos para impugnarse. Revise con cuidado la fecha de notificación y qué se le está comunicando.",
    bullets: [
      "La notificación o resolución completa, con la fecha en que la recibió.",
      "El número de expediente o trámite, si aparece.",
      "Los escritos que ya presentó y cualquier prueba de su solicitud.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Recibí una notificación del Estado y necesito orientación administrativa.",
    urgency: "Los plazos para reclamar pueden ser breves. Si la recibió hace poco, consulte pronto.",
  },
  {
    id: "deuda",
    label: "Me deben dinero",
    areaSlug: "civil",
    also: "comercial",
    title: "Deudas entre particulares",
    lead: "Para reclamar un pago, la pregunta central es qué prueba existe de la deuda y si se acordó un plazo. Un contrato, una factura o reconocimientos escritos pueden cambiar la vía a seguir.",
    bullets: [
      "Contrato, factura, pagaré o cualquier documento donde conste la deuda.",
      "Comprobantes de transferencia o de pagos parciales.",
      "Mensajes donde la otra persona reconozca lo que debe.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Me deben dinero y necesito orientación para saber cómo reclamarlo.",
  },
  {
    id: "contrato",
    label: "Problema con mi empresa o un contrato",
    areaSlug: "comercial",
    title: "Contratos y operaciones comerciales",
    lead: "En asuntos comerciales, los detalles del contrato y la forma en que las partes se han comunicado suelen ser decisivos. Conviene revisar el texto y aclarar qué se esperaba de cada parte.",
    bullets: [
      "El contrato y sus anexos, si existen.",
      "Facturas, actas, cuentas y comunicaciones relevantes.",
      "La cédula jurídica de la empresa y la identificación de la contraparte.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Tengo un problema con mi empresa o con un contrato y necesito orientación comercial.",
  },
  {
    id: "derechos",
    label: "Se violó un derecho fundamental",
    areaSlug: "constitucional",
    title: "Derechos fundamentales",
    lead: "Cuando una actuación u omisión del Estado afecta derechos como la igualdad, la libertad o el debido proceso, puede existir una vía constitucional. Es importante identificar el acto y la autoridad responsable.",
    bullets: [
      "El acto, la resolución o la actuación que considera lesiva.",
      "La cronología de lo ocurrido y las pruebas disponibles.",
      "Las gestiones previas que haya hecho ante la institución.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Considero que se violó un derecho fundamental y necesito orientación.",
    urgency: "Algunos recursos constitucionales tienen plazos y requisitos específicos.",
  },
  {
    id: "nose",
    label: "No sé en qué área está mi caso",
    areaSlug: null,
    title: "Empecemos por entender qué pasó",
    lead: "No necesita saber a qué área pertenece su problema. Descríbalo con sus palabras, en orden y con las fechas que recuerde; a partir de eso se puede identificar el área y los posibles pasos.",
    bullets: [
      "Qué ocurrió y cuándo, en pocas líneas.",
      "Quiénes están involucrados.",
      "Qué le gustaría resolver o qué decisión necesita tomar.",
    ],
    waMessage:
      "Hola, Lic. Calderón. Tengo un problema legal y no sé bien en qué área ubicarlo. ¿Me podría orientar?",
  },
]

export type ProcessStep = {
  title: string
  text: string
  pending?: string
}

export const processSteps: ProcessStep[] = [
  {
    title: "El primer mensaje",
    text: "Escriba por WhatsApp o llame. Cuente qué pasó, con sus palabras y las fechas que recuerde. No necesita usar términos jurídicos.",
  },
  {
    title: "Conversación inicial",
    text: "El Lic. Calderón revisa su situación, identifica el área que podría aplicar y le indica qué información o documentos faltan para tener un panorama más claro.",
  },
  {
    title: "Ruta y honorarios",
    text: "Se le explican las opciones, los pasos previsibles y los honorarios. Solo si usted decide continuar se formaliza la contratación.",
    pending: "honorarios y forma de trabajo",
  },
  {
    title: "Trabajo y seguimiento",
    text: "Con la ruta acordada, se avanza en cada gestión y se le mantiene informado de los avances y de lo que se necesita de su parte.",
  },
]

export type ChecklistItem = {
  title: string
  text: string
}

export const consultationChecklist: ChecklistItem[] = [
  {
    title: "Una cronología breve",
    text: "Anote qué pasó y en qué fechas, en orden. Una hoja o una nota en el teléfono es suficiente.",
  },
  {
    title: "Los documentos base",
    text: "Cédula, contratos, notificaciones, recibos, mensajes y comprobantes relacionados con el asunto.",
  },
  {
    title: "Lo que ya hizo",
    text: "Trámites presentados, respuestas recibidas y nombres de las personas o instituciones involucradas.",
  },
  {
    title: "Sus preguntas",
    text: "Qué le preocupa, qué le gustaría resolver y qué opciones ha considerado.",
  },
]

export type FaqItem = {
  question: string
  answer?: string
  pending?: string
  review?: boolean
}

export const faqs: FaqItem[] = [
  {
    question: "¿Cómo puedo contactar al Lic. Calderón?",
    answer:
      "La vía más directa es WhatsApp: +506 8823 5433. También puede llamar a ese mismo número o escribir a Elicalperez@yahoo.es o a eli.ema.mary@gmail.com. Si lo prefiere, el formulario de contacto de esta página le ayuda a armar el mensaje.",
  },
  {
    question: "¿Tengo que saber en qué área está mi caso?",
    answer:
      "No. La mayoría de las personas no conoce las categorías del derecho y no necesita conocerlas. Describa lo que pasó con sus palabras; a partir de eso se identifica el área y los posibles pasos.",
  },
  {
    question: "¿Qué información conviene enviar en el primer mensaje?",
    answer:
      "Una descripción breve de lo ocurrido, las fechas importantes, qué documentos tiene y qué le gustaría resolver. No es necesario enviar documentos completos ni datos sensibles en el primer contacto.",
  },
  {
    question: "¿Escribir por WhatsApp me obliga a contratar sus servicios?",
    answer:
      "No. El primer contacto sirve para conocer su situación y orientarle sobre los siguientes pasos. La forma de trabajo, los alcances y los honorarios se acuerdan antes de iniciar cualquier gestión.",
    review: true,
  },
  {
    question: "¿La primera consulta tiene un costo?",
    pending: "costo de la primera consulta, si aplica, y forma de pago.",
  },
  {
    question: "¿Dónde atiende y en qué horario?",
    pending: "lugar o modalidad de atención y horario de disponibilidad.",
  },
  {
    question: "¿Puede garantizarme el resultado de mi caso?",
    answer:
      "No. Ningún abogado puede prometer un resultado: cada asunto depende de los hechos, las pruebas y la valoración de quien decide. El compromiso es trabajar con rigor y transparencia en cada etapa.",
    review: true,
  },
  {
    question: "¿Cuánto puede durar un proceso?",
    answer:
      "Depende de la materia, de la complejidad del caso y de la carga de los tribunales. Por eso no es responsable prometer un plazo. Una vez que se conozca su situación, se le puede explicar el camino previsible y las etapas que podrían aplicar.",
    review: true,
  },
  {
    question: "¿Lo que le escriba es confidencial?",
    answer:
      "El secreto profesional es un deber de todo abogado en el ejercicio de su profesión, por lo que la información que reciba el Lic. Calderón con motivo de su consulta merece reserva. Aun así, procure no enviar más datos sensibles de los necesarios.",
    review: true,
  },
  {
    question: "¿Qué hago si estoy en peligro ahora mismo?",
    answer:
      "Llame al 911 de inmediato. Si se trata de una urgencia legal pero no de un peligro inmediato, puede llamar al +506 8823 5433 o escribir por WhatsApp.",
  },
]

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "aside"; text: string }

export type Guide = {
  slug: string
  title: string
  excerpt: string
  areaLabel: string
  waMessage: string
  blocks: GuideBlock[]
}

export const guides: Guide[] = [
  {
    slug: "si-lo-despidieron",
    title: "Si lo despidieron: cómo ordenar su caso antes de actuar",
    excerpt:
      "Una guía práctica para reunir la información básica, entender qué suele revisarse y evitar decisiones apresuradas.",
    areaLabel: "Laboral",
    waMessage:
      "Hola, Lic. Calderón. Leí la guía sobre despidos y necesito orientación sobre mi situación.",
    blocks: [
      {
        type: "p",
        text: "Un despido suele llegar con desconcierto y con presión por actuar rápido. Antes de dar por cerrado un acuerdo o de discutir con la empleadora, conviene ordenar los hechos y los documentos. Esta guía le ayuda a hacerlo con calma.",
      },
      { type: "h2", text: "1. Fije los hechos básicos" },
      {
        type: "p",
        text: "Anote en una hoja la fecha en que empezó a trabajar, el puesto, cuánto ganaba y cómo le comunicaron la terminación: en persona, por teléfono, por escrito o por mensaje. Si recibió una carta, consérvela tal como se la entregaron.",
      },
      { type: "h2", text: "2. Reúna lo que ya existe" },
      {
        type: "ul",
        items: [
          "Contrato de trabajo y cualquier anexo.",
          "Colillas de pago, comprobantes de depósito y el último reporte de deducciones.",
          "Carta de despido o renuncia, si existe.",
          "Mensajes, correos y notas de voz sobre los motivos del despido o sobre temas laborales.",
          "Registros de horario, marcas de entrada y salida o cualquier prueba de horas extra.",
        ],
      },
      { type: "h2", text: "3. No firme sobre la marcha" },
      {
        type: "p",
        text: "Es común que, en la misma reunión, se le pida firmar una renuncia, un recibo o un acuerdo de terminación. Aunque insistan, tenga presente que lo que firme puede tener efectos sobre sus derechos. Pida una copia, tómese el tiempo de leerla y, si no la entiende, no la firme sin orientación.",
      },
      { type: "h2", text: "4. Qué suele revisarse" },
      {
        type: "p",
        text: "En materia laboral se examina el tipo de terminación y las circunstancias: si hubo causa, si se dio aviso, si quedaron pagos pendientes y cuáles pruebas existen. Cada caso es diferente y ningún resultado puede prometerse de antemano.",
      },
      { type: "h2", text: "5. Cuándo consultar" },
      {
        type: "p",
        text: "Cuanto antes. Los derechos laborales y las vías para reclamarlos pueden estar sujetos a plazos. Escriba al Lic. Calderón por WhatsApp con una idea general de lo que pasó y la fecha del despido.",
      },
      {
        type: "aside",
        text: "Información general para Costa Rica, con fines educativos. No es asesoría legal para su caso particular.",
      },
    ],
  },
  {
    slug: "le-llego-una-citacion",
    title: "Le llegó una citación o una notificación: qué hacer primero",
    excerpt:
      "Qué suele significar una citación, cómo guardar la información importante y por qué conviene buscar orientación antes de firmar o declarar.",
    areaLabel: "Guía general",
    waMessage:
      "Hola, Lic. Calderón. Recibí una citación o notificación y necesito orientación sobre qué hacer.",
    blocks: [
      {
        type: "p",
        text: "Una citación, una notificación judicial o una comunicación de una institución pública casi siempre requiere atención y, en muchos casos, una reacción dentro de un plazo. La primera medida es la calma: no ignorarla, pero tampoco actuar sin entender.",
      },
      { type: "h2", text: "1. Identifique quién la envía y para qué" },
      {
        type: "p",
        text: "Anote la autoridad o el juzgado que la emite, el nombre del proceso, el número de expediente y la fecha de la cita o del plazo. Ese número de expediente suele ser la puerta de entrada a la información del caso.",
      },
      { type: "h2", text: "2. Conserve todo con fechas" },
      {
        type: "ul",
        items: [
          "El documento completo; si lo recibió en papel, guárdelo con el sobre.",
          "Si llegó por correo o por un sistema electrónico, guarde el correo o la captura con la fecha.",
          "Anote cuándo y cómo lo recibió.",
        ],
      },
      { type: "h2", text: "3. Distinga de qué área viene" },
      {
        type: "p",
        text: "La autoridad que envía la comunicación y el motivo cambian mucho el camino: puede tratarse de un procedimiento civil o de familia, de una causa penal o de un acto administrativo. Esa diferencia importa, porque los derechos y los plazos no son iguales.",
      },
      { type: "h2", text: "4. Antes de firmar o declarar" },
      {
        type: "p",
        text: "No firme documentos que no entienda, no se presente a declarar sin saber de qué se le acusa y no entregue información sensible sin orientación. Si ya acudió, anote lo que le preguntaron y lo que respondió.",
      },
      { type: "h2", text: "5. Busque orientación pronto" },
      {
        type: "p",
        text: "Si la citación es reciente o la cita está cerca, no espere. Escriba por WhatsApp indicando la autoridad, la fecha y el motivo general, y describa el documento que recibió.",
      },
      {
        type: "aside",
        text: "Si tiene miedo por su seguridad o cree que existe un riesgo inmediato, llame al 911. Esta guía es información general y no sustituye una consulta.",
      },
    ],
  },
  {
    slug: "me-deben-dinero",
    title: "Me deben dinero: por dónde empezar",
    excerpt:
      "Cómo documentar una deuda, ordenar las pruebas y entender por qué el tipo de respaldo cambia la vía para cobrar.",
    areaLabel: "Civil y Comercial",
    waMessage:
      "Hola, Lic. Calderón. Leí la guía sobre deudas y necesito orientación para reclamar un dinero que me deben.",
    blocks: [
      {
        type: "p",
        text: "Reclamar un dinero prestado o un pago pendiente empieza mucho antes de cualquier tribunal: empieza por saber qué prueba existe de la deuda. A partir de eso se puede saber si conviene un acuerdo, un cobro formal u otra vía.",
      },
      { type: "h2", text: "1. Identifique la obligación" },
      {
        type: "p",
        text: "Aclare si la deuda viene de un préstamo entre conocidos, una venta, un servicio prestado, un contrato comercial o un pagaré. Anote el monto, la fecha en que nació y cuándo debía pagarse.",
      },
      { type: "h2", text: "2. Reúna las pruebas" },
      {
        type: "ul",
        items: [
          "Contrato, pagaré, letra de cambio o documento firmado.",
          "Facturas y comprobantes de entrega del producto o del servicio.",
          "Transferencias, depósitos o pagos parciales.",
          "Mensajes, correos o audios donde la otra persona reconozca la deuda o pida tiempo.",
        ],
      },
      { type: "h2", text: "3. Intente un acuerdo por escrito" },
      {
        type: "p",
        text: "Muchas deudas se resuelven con un acuerdo de pago razonable. Si llega a uno, redáctelo de forma clara: quién paga, cuánto, cuándo y qué pasa si se incumple. Un acuerdo mal redactado puede convertirse en un problema nuevo.",
      },
      { type: "h2", text: "4. Qué cambia según el documento" },
      {
        type: "p",
        text: "No es lo mismo cobrar una deuda respaldada con un documento ejecutivo que una deuda que solo consta en mensajes. Esa diferencia influye en el tipo de proceso, en su duración y en las pruebas necesarias.",
      },
      { type: "h2", text: "5. Cuándo consultar" },
      {
        type: "p",
        text: "Si la otra parte dejó de responder, si el plazo venció hace tiempo o si el monto es considerable, conviene revisar el caso antes de seguir reclamando por cuenta propia. Algunas acciones pueden prescribir con el tiempo.",
      },
      {
        type: "aside",
        text: "Información general para Costa Rica, con fines educativos. No es asesoría legal para su caso particular.",
      },
    ],
  },
  {
    slug: "preparar-su-primera-consulta",
    title: "Cómo preparar su primera consulta",
    excerpt:
      "Una lista sencilla para aprovechar la conversación: qué anotar, qué documentos llevar y qué preguntas hacer.",
    areaLabel: "Guía general",
    waMessage:
      "Hola, Lic. Calderón. Leí la guía para preparar la primera consulta y me gustaría agendar una conversación.",
    blocks: [
      {
        type: "p",
        text: "La primera conversación con un abogado funciona mejor cuando hay un punto de partida ordenado. No necesita saber de leyes ni tener todo resuelto: basta con reunir los hechos y los documentos que ya están a su alcance.",
      },
      { type: "h2", text: "Antes de la conversación" },
      {
        type: "ul",
        items: [
          "Escriba una cronología breve: qué pasó y en qué fechas.",
          "Reúna los documentos básicos: cédula, contratos, notificaciones, recibos y mensajes.",
          "Anote los nombres de las personas o instituciones involucradas.",
          "Piense en qué le gustaría resolver y en las preguntas que quiere hacer.",
        ],
      },
      { type: "h2", text: "Durante la conversación" },
      {
        type: "ul",
        items: [
          "Cuente los hechos con sus palabras; el abogado le preguntará lo que falte.",
          "Pregunte por los pasos posibles, los riesgos y los tiempos estimados.",
          "Pida que le expliquen los honorarios y la forma de trabajo antes de decidir.",
          "Si algo no le queda claro, pídale que se lo explique de nuevo.",
        ],
      },
      { type: "h2", text: "Si no tiene todos los documentos" },
      {
        type: "p",
        text: "No se preocupe. Es normal no contar con todo. Parte del trabajo consiste en saber qué falta, cómo conseguirlo y qué conviene conservar. Si tiene una fecha límite cercana, dígalo desde el primer mensaje.",
      },
      {
        type: "aside",
        text: "Esta guía es información general y no sustituye una consulta sobre su caso.",
      },
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

export function readingMinutes(guide: Guide) {
  const words = guide.blocks
    .map((block) => {
      if (block.type === "ul") return block.items.join(" ")
      return block.text
    })
    .join(" ")
    .split(/\s+/).length
  return Math.max(2, Math.ceil(words / 180))
}
