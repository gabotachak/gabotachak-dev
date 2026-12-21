// Single source of truth for Gabriel's professional profile.
// The site (Experience, Stack, Education, case-study headers), llms.txt and the CV PDFs
// (/cv.pdf and /es/cv.pdf) are all built from this file. Edit here, push, and every output updates.
import type { Lang } from "../i18n/translations";

type L10n = Record<Lang, string>;
type L10nList = Record<Lang, string[]>;
/** [year, month], read as UTC so the build timezone cannot shift a month. */
export type YM = [number, number];

export const person = {
  name: "Gabriel Anzola Tachak",
  headline: {
    en: "Senior Backend Engineer · Go, Python, APIs, Microservices",
    es: "Ingeniero Backend Senior · Go, Python, APIs, Microservicios",
  } satisfies L10n,
  email: "hi@gabotachak.dev",
  phone: "+57 300 565 3204",
  linkedin: "linkedin.com/in/gabotachak",
  web: "gabotachak.dev",
  location: { en: "Bogotá, Colombia (GMT-5)", es: "Bogotá, Colombia (GMT-5)" } satisfies L10n,
};

/** CV summary. Plain space as thousands separator, as in the rest of the copy. */
export const summary: L10n = {
  en: "Senior backend engineer with 5+ years building APIs and microservices, mostly in Go and Python. I spent four years on Mercado Libre's identity and access team, where the APIs I worked on handle 1 000 000+ requests a day. Since then I've taken backend contracts for Compass and The Home Depot US, and today I build Go services for fintech projects at redbee. I care about services that answer fast and access rules that hold up.",
  es: "Ingeniero backend senior con más de 5 años construyendo APIs y microservicios, sobre todo en Go y Python. Pasé cuatro años en el equipo de identidad y accesos de Mercado Libre, donde las APIs en las que trabajé reciben 1 000 000+ solicitudes al día. Después tomé contratos backend para Compass y The Home Depot US, y hoy construyo servicios en Go para proyectos fintech en redbee. Me importan los servicios que responden rápido y las reglas de acceso que se sostienen.",
};

export interface Job {
  /** Stable id; case studies in translations.ts point at it. */
  id: string;
  /** One-line summary: the Experience table on the site and llms.txt. */
  line: L10n;
  company: string;
  client: string | null;
  start: YM;
  /** null = current job. */
  end: YM | null;
  role: L10n;
  /** Work mode and contract type, e.g. ["Remote", "Contract"]. */
  mode: L10nList;
  bullets: L10nList;
  /** Languages and tools only, no frameworks (frameworks live in the skills table). */
  tech: string[];
}

/** Newest first. */
export const jobs: Job[] = [
  {
    id: "redbee",
    line: {
      en: "Go backend services and REST APIs for fintech projects at financial-industry clients, including integrations with SOAP services.",
      es: "Servicios backend y APIs REST en Go para proyectos fintech de clientes del sector financiero, con integraciones a servicios SOAP.",
    },
    company: "redbee",
    client: null,
    start: [2026, 11],
    end: null,
    role: { en: "Senior Backend Developer", es: "Desarrollador Backend Senior" },
    mode: { en: ["Remote", "Contract"], es: ["Remoto", "Contrato"] },
    bullets: {
      en: [
        "I design, build and maintain backend services and REST APIs in Go for fintech projects at clients in the financial industry.",
        "I build integrations with internal and external systems, including SOAP services.",
      ],
      es: [
        "Diseño, construyo y mantengo servicios backend y APIs REST en Go para proyectos fintech de clientes del sector financiero.",
        "Construyo integraciones con sistemas internos y externos, incluidos servicios SOAP.",
      ],
    },
    tech: ["Go", "REST APIs", "SOAP"],
  },
  {
    id: "lealup",
    line: {
      en: "Founding engineer on a multi-tenant CRM oriented to AI agents. Designed and built its workflows service in Go, with Temporal for long-running workflows.",
      es: "Ingeniero fundador de un CRM multi-tenant orientado a agentes de IA. Diseñé y construí su servicio de workflows en Go, con Temporal para los flujos de larga duración.",
    },
    company: "LealUp",
    client: null,
    start: [2026, 10],
    end: [2026, 11],
    role: { en: "Backend Engineer", es: "Ingeniero Backend" },
    mode: { en: ["Remote", "Contract"], es: ["Remoto", "Contrato"] },
    bullets: {
      en: [
        "As a founding engineer, I designed and built the workflows service of a multi-tenant CRM oriented to AI agents, in Go, with Temporal orchestrating long-running workflows.",
        "I defined how the workflows service integrates with the existing multi-tenant platform and the core CRM.",
      ],
      es: [
        "Como ingeniero fundador, diseñé y construí el servicio de workflows de un CRM multi-tenant orientado a agentes de IA, en Go, con Temporal para orquestar flujos de larga duración.",
        "Definí cómo se integra el servicio de workflows con la plataforma multi-tenant existente y con el núcleo del CRM.",
      ],
    },
    tech: ["Go", "Temporal"],
  },
  {
    id: "compass",
    line: {
      en: "Go services and REST APIs for a leading US real estate platform. Rebuilt a core Go microservice and cut P95 latency by 90%.",
      es: "Servicios y APIs REST en Go para una plataforma inmobiliaria líder en EE. UU. Reconstruí un microservicio central y bajé el P95 un 90%.",
    },
    company: "Workstate",
    client: "Compass",
    start: [2026, 4],
    end: [2026, 7],
    role: { en: "Backend Engineer", es: "Ingeniero Backend" },
    mode: { en: ["Remote", "Contract"], es: ["Remoto", "Contrato"] },
    bullets: {
      en: [
        "I rebuilt a core Go microservice and cut P95 response times by 90%, which removed a bottleneck that kept coming back in the platform's request pipeline.",
        "I built Go services and REST APIs for Compass, one of the leading real estate platforms in the US, working with distributed international teams.",
      ],
      es: [
        "Reconstruí un microservicio central en Go y bajé el P95 de respuesta en un 90%, lo que eliminó un cuello de botella que volvía una y otra vez en el pipeline de solicitudes.",
        "Construí servicios y APIs REST en Go para Compass, una de las principales plataformas inmobiliarias de EE.UU., trabajando con equipos internacionales distribuidos.",
      ],
    },
    tech: ["Go", "gRPC", "GCP", "Kubernetes", "Grafana"],
  },
  {
    id: "homedepot",
    line: {
      en: "Led planning and development of Go gRPC microservices for inventory management on GCP.",
      es: "Planeación y desarrollo de microservicios gRPC en Go para la gestión de inventario sobre GCP.",
    },
    company: "NEORIS",
    client: "The Home Depot US",
    start: [2025, 12],
    end: [2026, 3],
    role: { en: "Backend Developer", es: "Desarrollador Backend" },
    mode: { en: ["Remote", "Contract"], es: ["Remoto", "Contrato"] },
    bullets: {
      en: [
        "I led the technical planning and development of Go gRPC microservices for inventory management in The Home Depot's US retail ecosystem.",
        "I designed event-driven workflows on GCP with Pub/Sub and Cloud Workflows, so multi-step operations run asynchronously.",
        "I automated deployments and infrastructure with GitHub Actions, Spinnaker and Terraform.",
        "I moved secrets into Vault and tuned caching on Redis (Memorystore). Grafana told me whether it worked.",
      ],
      es: [
        "Lideré la planeación técnica y el desarrollo de microservicios gRPC en Go para la gestión de inventario del ecosistema retail de The Home Depot en EE.UU.",
        "Diseñé flujos orientados a eventos en GCP con Pub/Sub y Cloud Workflows, para que las operaciones de varios pasos corran de forma asíncrona.",
        "Automaticé despliegues e infraestructura con GitHub Actions, Spinnaker y Terraform.",
        "Moví los secretos a Vault y ajusté la caché en Redis (Memorystore). Grafana me decía si había funcionado.",
      ],
    },
    tech: ["Go", "gRPC", "GCP", "Pub/Sub", "Redis", "Vault", "Terraform", "GitHub Actions", "Spinnaker", "Grafana"],
  },
  {
    id: "rag",
    line: {
      en: "RAG chatbot on WhatsApp for a presidential campaign, running a local model on Ollama, with 1 000+ active users.",
      es: "Chatbot RAG en WhatsApp para una campaña presidencial, con un modelo local en Ollama y 1 000+ usuarios activos.",
    },
    company: "Personally AI",
    client: null,
    start: [2025, 10],
    end: [2025, 11],
    role: { en: "Backend Developer Consultant", es: "Consultor Backend" },
    mode: { en: ["Remote", "Contract"], es: ["Remoto", "Contrato"] },
    bullets: {
      en: [
        "I built a RAG chatbot on WhatsApp for a presidential campaign. It ran a local model through Ollama, with Twilio handling the messaging.",
        "I wrote a hostility filter that caught abusive messages and prompt-injection attempts before they reached the model.",
        "I kept the knowledge base current with Selenium scrapers on a 24-hour refresh. The bot served 1 000+ active users.",
      ],
      es: [
        "Construí un chatbot RAG en WhatsApp para una campaña presidencial. Corría un modelo local con Ollama, y Twilio se encargaba de la mensajería.",
        "Escribí un filtro de hostilidad que detenía mensajes abusivos e intentos de prompt injection antes de que llegaran al modelo.",
        "Mantuve la base de conocimiento al día con scrapers de Selenium que se actualizaban cada 24 horas. El bot atendió a 1 000+ usuarios activos.",
      ],
    },
    tech: ["Python", "Ollama", "RAG", "Selenium", "Twilio", "WhatsApp API"],
  },
  {
    id: "meli",
    line: {
      en: "Go and Python microservices for the identity and access platform: 1 000 000+ daily requests, 40 000+ employees and 100 000+ external partners.",
      es: "Microservicios en Go y Python para la plataforma de identidad y accesos: 1 000 000+ solicitudes al día, 40 000+ empleados y 100 000+ socios externos.",
    },
    company: "Mercado Libre",
    client: null,
    start: [2021, 6],
    end: [2025, 9],
    role: { en: "Cybersecurity Developer, IAM", es: "Desarrollador de Ciberseguridad, IAM" },
    mode: { en: ["Hybrid", "Full-time"], es: ["Híbrido", "Tiempo completo"] },
    bullets: {
      en: [
        "I built and scaled Go and Python microservices for the identity and access platform. Its APIs handle 1 000 000+ requests a day from 40 000+ employees and 100 000+ external partners.",
        "I automated provisioning, deprovisioning and access rotation for Mercado Libre employees across AWS, GCP and 100+ internal systems.",
        "I cut API response times by 35% by reworking query plans and indexes on the busiest endpoints.",
        "I built an internal engine that automates periodic access reviews.",
        "I implemented regional data segmentation so identity data meets LATAM regulatory requirements.",
      ],
      es: [
        "Construí y escalé microservicios en Go y Python para la plataforma de identidad y accesos. Sus APIs reciben 1 000 000+ solicitudes al día de 40 000+ empleados y 100 000+ socios externos.",
        "Automaticé el aprovisionamiento, el desaprovisionamiento y la rotación de accesos de los empleados de Mercado Libre en AWS, GCP y 100+ sistemas internos.",
        "Reduje en un 35% los tiempos de respuesta de la API ajustando planes de consulta e índices en los endpoints con más tráfico.",
        "Construí un motor interno que automatiza las revisiones periódicas de acceso.",
        "Implementé segmentación regional de datos para que la información de identidad cumpla las regulaciones de LATAM.",
      ],
    },
    tech: ["Go", "Python", "REST APIs", "IAM", "RBAC", "OAuth2", "AWS", "GCP"],
  },
];

/** Projects listed on the CV. The site's project cards live in translations.ts and Work.astro. */
export const cvProjects: { name: string; url: string; desc: L10n; tech: string[] }[] = [
  {
    name: "tax-time",
    url: "tax-time.gabotachak.dev",
    desc: {
      en: "Colombian AI tax advisor that runs 100% locally on Ollama. No internet, no subscriptions.",
      es: "Asesor tributario colombiano con IA que corre 100% en local sobre Ollama. Sin internet y sin suscripciones.",
    },
    tech: ["Python", "Ollama", "RAG"],
  },
  {
    name: "SIA Bridge",
    url: "sia.gabotachak.dev",
    desc: {
      en: "Course-scheduling assistant for Universidad Nacional de Colombia's registration system. Queries that take about 2 s on the official system come back in about 1 ms.",
      es: "Asistente de horarios para el sistema de inscripciones de la Universidad Nacional de Colombia. Las consultas que tardan cerca de 2 s en el sistema oficial responden en cerca de 1 ms.",
    },
    tech: ["Go", "Docker"],
  },
];

export const education = {
  degree: { en: "B.Sc. Systems and Computing Engineering", es: "Ingeniería de Sistemas y Computación (B.Sc.)" } satisfies L10n,
  school: "Universidad Nacional de Colombia",
  period: { en: "Expected 2027", es: "Grado esperado: 2027" } satisfies L10n,
  note: { en: "Former Teaching Assistant, Numerical Methods (Python)", es: "Ex monitor de Métodos Numéricos (Python)" } satisfies L10n,
};

export const languages: { name: L10n; level: L10n; cefr: string | null }[] = [
  { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" }, cefr: null },
  { name: { en: "English", es: "Inglés" }, level: { en: "B2", es: "B2" }, cefr: "B2" },
];

export type SkillCategory = "languages" | "frameworks" | "protocols" | "databases" | "cloud" | "security" | "ai" | "tools";

/**
 * Self-assessed, 1 to 5. The rating appears only in the CV's skills table; the site shows the names.
 * A skill without a rating is listed on the site but left out of the CV table.
 */
export const skills: { cat: SkillCategory; name: string; rating: number | null }[] = [
  { cat: "languages", name: "Go", rating: 5 },
  { cat: "languages", name: "Python", rating: 5 },
  { cat: "languages", name: "SQL", rating: 4 },
  { cat: "frameworks", name: "Gin / Gorilla Mux", rating: 5 },
  { cat: "frameworks", name: "FastAPI / Django / Flask", rating: 5 },
  { cat: "protocols", name: "gRPC & REST APIs", rating: 5 },
  { cat: "protocols", name: "SOAP", rating: null },
  { cat: "protocols", name: "Distributed Systems", rating: 4 },
  { cat: "databases", name: "PostgreSQL / MySQL", rating: 4 },
  { cat: "databases", name: "Redis / MongoDB", rating: 4 },
  { cat: "cloud", name: "GCP (Pub/Sub, Workflows, Storage)", rating: 4 },
  { cat: "cloud", name: "Docker & Linux", rating: 4 },
  { cat: "cloud", name: "Kubernetes", rating: 4 },
  { cat: "cloud", name: "GitHub Actions & CI/CD", rating: 4 },
  { cat: "cloud", name: "Terraform", rating: 4 },
  { cat: "cloud", name: "Grafana", rating: 4 },
  { cat: "cloud", name: "Spinnaker", rating: 3 },
  { cat: "security", name: "OAuth2, JWT & RBAC", rating: 4 },
  { cat: "security", name: "Vault", rating: 4 },
  { cat: "ai", name: "Ollama", rating: 3 },
  { cat: "ai", name: "LlamaIndex", rating: 3 },
  { cat: "tools", name: "Temporal", rating: null },
  { cat: "tools", name: "Selenium", rating: 3 },
  { cat: "tools", name: "Twilio", rating: 3 },
];

export const alsoUsed = ["TypeScript", "Bash", "AWS", "Kibana", "Datadog"];

// ── Helpers shared by the site, llms.txt and the CV ──

const monthFmt: Record<Lang, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }),
  es: new Intl.DateTimeFormat("es", { month: "short", year: "numeric", timeZone: "UTC" }),
};
export const fmtMonth = (lang: Lang, [y, m]: YM) => monthFmt[lang].format(Date.UTC(y, m - 1, 1)).replace(/\./g, "");
export const isoMonth = ([y, m]: YM) => `${y}-${String(m).padStart(2, "0")}`;
export const present: L10n = { en: "Present", es: "la actualidad" };
export const jobById = (id: string) => {
  const job = jobs.find((j) => j.id === id);
  if (!job) throw new Error(`Unknown job id: ${id}`);
  return job;
};
