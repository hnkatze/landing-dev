export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const FAQ_ITEMS = [
  {
    question: "¿Qué es un servidor MCP y para qué sirve?",
    answer:
      "MCP (Model Context Protocol) es un estándar que permite a asistentes de IA como Claude conectarse de forma segura a tus sistemas, bases de datos y herramientas. Un servidor MCP a medida le da a la IA acceso controlado a la información y a las acciones de tu negocio.",
  },
  {
    question: "¿Qué procesos se pueden automatizar?",
    answer:
      "Tareas repetitivas como captura y seguimiento de leads, respuestas por WhatsApp, reportes, sincronización entre sistemas y flujos de aprobación. Trabajamos con n8n, Zapier y flujos con IA, y priorizamos lo que más horas te ahorra cada semana.",
  },
  {
    question: "¿Trabajan con clientes fuera de Honduras?",
    answer:
      "Sí. Somos un estudio con base en San Pedro Sula y trabajamos de forma remota con empresas de todo LATAM.",
  },
  {
    question: "¿Cuánto cuesta y cuánto tarda un proyecto?",
    answer:
      "Depende del alcance. Cuéntanos qué necesitas y te enviamos una propuesta concreta con alcance, plazos e inversión en 48 horas.",
  },
  {
    question: "¿Cómo es el proceso de trabajo?",
    answer:
      "Cuatro etapas: análisis del negocio y los objetivos, diseño de arquitectura e interfaces, desarrollo en iteraciones cortas con revisiones, y entrega con despliegue, capacitación y acompañamiento.",
  },
  {
    question: "¿Ofrecen tutorías o charlas?",
    answer:
      "Sí. Damos mentorías 1:1, formación a equipos y charlas técnicas en empresas, universidades y eventos.",
  },
] as const satisfies readonly FaqItem[];

export const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};
