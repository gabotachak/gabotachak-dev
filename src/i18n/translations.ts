export type Lang = "en" | "es";

export const translations = {
  en: {
    meta: {
      title: "Gabriel Anzola Tachak · Senior Backend Engineer",
      description: "Gabriel Anzola Tachak, Senior Backend Engineer. Go and Python APIs, microservices and IAM. Bogotá, Colombia.",
    },
    hero: {
      eyebrow: "Senior Backend Engineer · Go & Python",
      tagline: "Coffee-flavored backend",
      lede: "I build the APIs that decide who can reach what, and I make them fast. Four years on Mercado Libre's identity platform, then backend contracts for The Home Depot US and Compass. Today I build Go services for fintech projects at redbee.",
      location: "Bogotá, Colombia · UTC−5",
      email: "Email me",
      cv: "View CV",
    },
    contact: {
      title: "Let's talk",
      copy: "Copy email",
      copied: "Email copied",
      copyFailed: "Could not copy. Select the address above.",
      whatsapp: "WhatsApp",
      save: "Save contact",
    },
    metrics: [
      { value: "140 000+", label: "employees and partners on the Mercado Libre IAM platform I built on" },
      { value: "100+", label: "internal systems under automated provisioning and access rotation" },
      { value: "−90%", label: "P95 latency after I rebuilt a core Go service for Compass" },
      { value: "1 000 000+", label: "daily requests to the Mercado Libre identity and access APIs I worked on" },
    ],
    sections: {
      experience: "Experience",
      stack: "Stack",
      stackNote: "Go and Python are my main languages; I pick whichever fits the problem and the team.",
      alsoLabel: "Also used",
      approach: "How I work",
      education: "Education and languages",
    },
    stackTable: {
      categories: {
        languages: "Languages",
        frameworks: "Frameworks",
        protocols: "Protocols and architecture",
        databases: "Databases",
        cloud: "Cloud and DevOps",
        security: "Security",
        ai: "AI / LLM",
        tools: "Tools",
      },
    },
    experience: {
      to: "to",
      caseLink: "Case study",
    },
    work: {
      title: "Selected work",
      otherTitle: "Other projects",
      privateRepo: "Private repo",
      cases: [
        {
          id: "meli",
          title: "Identity and access at Mercado Libre",
          rows: [
            { label: "Scale", items: ["The platform's APIs handle 1 000 000+ requests a day from 40 000+ employees and 100 000+ external partners."] },
            {
              label: "What I did",
              items: [
                "Built and scaled the Go and Python microservices behind the identity and access platform.",
                "Automated provisioning, deprovisioning and access rotation for employees across AWS, GCP and 100+ internal systems.",
                "Built an internal engine that automates periodic access reviews.",
                "Implemented regional data segmentation so identity data meets LATAM regulatory requirements.",
              ],
            },
            { label: "Result", items: ["Cut API response times by 35% by reworking query plans and indexes on the busiest endpoints."] },
          ],
        },
        {
          id: "compass",
          title: "Rebuilding a core Go service for Compass",
          rows: [
            { label: "Problem", items: ["A bottleneck kept coming back in the platform's request pipeline."] },
            {
              label: "What I did",
              items: [
                "Rebuilt a core Go microservice.",
                "Built Go services and REST APIs for Compass, one of the leading real estate platforms in the US, working with distributed international teams.",
              ],
            },
            { label: "Result", items: ["Cut P95 response times by 90% and removed the bottleneck."] },
          ],
        },
        {
          id: "homedepot",
          title: "Inventory microservices for The Home Depot US",
          rows: [
            {
              label: "What I did",
              items: [
                "Led the technical planning and development of Go gRPC microservices for inventory management in The Home Depot's US retail ecosystem.",
                "Designed event-driven workflows on GCP with Pub/Sub and Cloud Workflows, so multi-step operations run asynchronously.",
                "Automated deployments and infrastructure with GitHub Actions, Spinnaker and Terraform.",
                "Moved secrets into Vault and tuned caching on Redis (Memorystore), with Grafana to confirm the effect.",
              ],
            },
          ],
        },
      ],
      other: [
        { id: "tax-time", desc: "Colombian AI tax advisor that runs 100% locally on Ollama. No internet, no subscriptions." },
        {
          id: "sia-unal-bridge",
          desc: "Go API over the Universidad Nacional de Colombia's student system, which has no API of its own. It replays the system's own protocol and caches the results in PostgreSQL.",
        },
      ],
    },
    approach: [
      {
        title: "Measure, then fix",
        desc: "I look at P95 latency and query plans before touching code, with Grafana, Kibana or Datadog. That's how a core Go service lost 90% of its P95 at Compass, and how the busiest Mercado Libre IAM endpoints got 35% faster.",
      },
      {
        title: "Access rules first",
        desc: "Four years in IAM changed how I start a design. Before endpoints, I want to know who can reach what and how we prove it later. RBAC, OAuth2 and JWT, secrets in Vault.",
      },
      {
        title: "Ownership from planning to production",
        desc: "Most of my work has been under my own technical ownership. At The Home Depot US I led the technical planning of the inventory microservices, then built them with the team.",
      },
      {
        title: "Local AI when possible",
        desc: "I'd rather run models on hardware the user controls. tax-time runs fully on Ollama, and the campaign chatbot answered 1 000+ users with a local model.",
      },
    ],
    education: {
      languagesLabel: "Languages",
    },
    uses: {
      meta: {
        title: "Uses · Gabriel Anzola Tachak",
        description: "The machines, display, tools and interests behind Gabriel Anzola Tachak's work.",
      },
      title: "Uses",
      lede: "The machines and tools I work with, and what I read and play when I am not working.",
      machinesTitle: "Machines",
      toolsTitle: "Tools",
      interestsTitle: "Interests",
      archBtw: "(I use arch btw)",
      keys: { chip: "Chip", cpu: "CPU", gpu: "GPU", memory: "Memory", storage: "Storage", screen: "Screen" },
      mac: { kind: "Laptop", sub: "macOS Tahoe" },
      desktop: { kind: "Desktop", sub: "CachyOS · Arch Linux" },
      display: { title: "Display", sub: "2 560×1 440 · 75 Hz · shared between both machines" },
      tools: [
        { label: "Editor", name: "Antigravity IDE", note: "and VSCode" },
        { label: "Browser", name: "Zen Browser", note: "(Firefox rules)" },
        { label: "Shell", name: "fish", note: "" },
        { label: "AI", name: "Claude Code", note: "and Antigravity CLI" },
      ],
    },
    interests: [
      {
        title: "Open and local AI",
        desc: "I run local models with Ollama and follow the open source AI ecosystem. I prefer tools that keep data on hardware I control, and I care about AI that is built ethically and sustainably.",
        tags: ["Ollama", "open source", "privacy", "local LLMs"],
      },
      {
        title: "The ARM era",
        desc: "I like how RISC designs are changing personal computing. Apple Silicon showed it works; now Nvidia DGX Spark and ARM laptops are bringing it to more people.",
        tags: ["RISC", "ARM", "Apple Silicon", "DGX Spark"],
      },
      {
        title: "Music and vinyl",
        desc: "Rock, pop, indie and electronic. I collect vinyl.",
        tags: ["Rock", "Indie", "Electro", "vinyl"],
      },
      {
        title: "Gaming",
        desc: "Nintendo Switch for Mario and Zelda. Steam for AAA single-player games and indie platformers.",
        tags: ["Nintendo Switch", "Steam", "Zelda", "indie"],
      },
    ],
    lfm: {
      title: "Last listened",
      nowPlaying: "Now playing",
      lastPlayed: "Last played",
      profile: "Last.fm profile",
    },
  },
  es: {
    meta: {
      title: "Gabriel Anzola Tachak · Ingeniero Backend Senior",
      description: "Gabriel Anzola Tachak, Ingeniero Backend Senior. APIs en Go y Python, microservicios e IAM. Bogotá, Colombia.",
    },
    hero: {
      eyebrow: "Ingeniero Backend Senior · Go y Python",
      tagline: "Backend con notas de café",
      lede: "Construyo las APIs que deciden quién puede entrar a qué, y las hago rápidas. Cuatro años en la plataforma de identidad de Mercado Libre y después contratos backend para The Home Depot US y Compass. Hoy construyo servicios en Go para proyectos fintech en redbee.",
      location: "Bogotá, Colombia · UTC−5",
      email: "Escríbeme",
      cv: "Ver CV",
    },
    contact: {
      title: "Hablemos",
      copy: "Copiar correo",
      copied: "Correo copiado",
      copyFailed: "No se pudo copiar. Selecciona la dirección de arriba.",
      whatsapp: "WhatsApp",
      save: "Guardar contacto",
    },
    metrics: [
      { value: "140 000+", label: "empleados y socios en la plataforma IAM de Mercado Libre" },
      { value: "100+", label: "sistemas internos con aprovisionamiento y rotación de accesos automatizados" },
      { value: "−90%", label: "de latencia P95 tras reconstruir un servicio central en Go para Compass" },
      { value: "1 000 000+", label: "solicitudes diarias a las APIs de identidad y acceso de Mercado Libre en las que trabajé" },
    ],
    sections: {
      experience: "Experiencia",
      stack: "Stack",
      stackNote: "Go y Python son mis lenguajes principales; uso el que mejor encaje con el problema y el equipo.",
      alsoLabel: "También he usado",
      approach: "Cómo trabajo",
      education: "Educación e idiomas",
    },
    stackTable: {
      categories: {
        languages: "Lenguajes",
        frameworks: "Frameworks",
        protocols: "Protocolos y arquitectura",
        databases: "Bases de datos",
        cloud: "Cloud y DevOps",
        security: "Seguridad",
        ai: "IA / LLM",
        tools: "Herramientas",
      },
    },
    experience: {
      to: "a",
      caseLink: "Ver el caso",
    },
    work: {
      title: "Trabajo destacado",
      otherTitle: "Otros proyectos",
      privateRepo: "Repo privado",
      cases: [
        {
          id: "meli",
          title: "Identidad y accesos en Mercado Libre",
          rows: [
            { label: "Escala", items: ["Las APIs de la plataforma reciben 1 000 000+ solicitudes al día de 40 000+ empleados y 100 000+ socios externos."] },
            {
              label: "Qué hice",
              items: [
                "Construí y escalé los microservicios en Go y Python de la plataforma de identidad y accesos.",
                "Automaticé el aprovisionamiento, el desaprovisionamiento y la rotación de accesos de los empleados en AWS, GCP y 100+ sistemas internos.",
                "Construí un motor interno que automatiza las revisiones periódicas de acceso.",
                "Implementé segmentación regional de datos para que la información de identidad cumpla las regulaciones de LATAM.",
              ],
            },
            {
              label: "Resultado",
              items: ["Reduje en un 35% los tiempos de respuesta de la API ajustando planes de consulta e índices en los endpoints con más tráfico."],
            },
          ],
        },
        {
          id: "compass",
          title: "Reconstruir un servicio central en Go para Compass",
          rows: [
            { label: "Problema", items: ["Un cuello de botella reaparecía una y otra vez en el pipeline de solicitudes de la plataforma."] },
            {
              label: "Qué hice",
              items: [
                "Reconstruí un microservicio central en Go.",
                "Construí servicios en Go y APIs REST para Compass, una de las principales plataformas inmobiliarias de EE. UU., trabajando con equipos internacionales distribuidos.",
              ],
            },
            { label: "Resultado", items: ["Reduje un 90% los tiempos de respuesta P95 y eliminé el cuello de botella."] },
          ],
        },
        {
          id: "homedepot",
          title: "Microservicios de inventario para The Home Depot US",
          rows: [
            {
              label: "Qué hice",
              items: [
                "Lideré la planeación técnica y el desarrollo de microservicios gRPC en Go para la gestión de inventario del ecosistema retail de The Home Depot en EE. UU.",
                "Diseñé flujos orientados a eventos en GCP con Pub/Sub y Cloud Workflows, para que las operaciones de varios pasos corran de forma asíncrona.",
                "Automaticé despliegues e infraestructura con GitHub Actions, Spinnaker y Terraform.",
                "Moví los secretos a Vault y ajusté la caché en Redis (Memorystore), con Grafana para confirmar el efecto.",
              ],
            },
          ],
        },
      ],
      other: [
        { id: "tax-time", desc: "Asesor tributario colombiano con IA que corre 100% en local sobre Ollama. Sin internet y sin suscripciones." },
        {
          id: "sia-unal-bridge",
          desc: "API en Go sobre el sistema académico de la Universidad Nacional de Colombia, que no tiene API propia. Repite el protocolo del propio sistema y guarda los resultados en PostgreSQL.",
        },
      ],
    },
    approach: [
      {
        title: "Primero medir, después arreglar",
        desc: "Reviso la latencia P95 y los planes de consulta antes de tocar código, con Grafana, Kibana o Datadog. Así un servicio central en Go perdió el 90% de su P95 en Compass, y los endpoints IAM con más tráfico de Mercado Libre respondieron un 35% más rápido.",
      },
      {
        title: "Las reglas de acceso van primero",
        desc: "Cuatro años en IAM cambiaron cómo empiezo un diseño. Antes de los endpoints quiero saber quién puede entrar a qué y cómo lo vamos a demostrar después. RBAC, OAuth2 y JWT, secretos en Vault.",
      },
      {
        title: "Dueño del trabajo, de la planeación a producción",
        desc: "Casi todo mi trabajo ha estado bajo mi propia responsabilidad técnica. En The Home Depot US lideré la planeación técnica de los microservicios de inventario y después los construí con el equipo.",
      },
      {
        title: "IA local cuando se puede",
        desc: "Prefiero correr los modelos en hardware que controla el usuario. tax-time corre completo sobre Ollama, y el chatbot de la campaña atendió a 1 000+ usuarios con un modelo local.",
      },
    ],
    education: {
      languagesLabel: "Idiomas",
    },
    uses: {
      meta: {
        title: "Setup · Gabriel Anzola Tachak",
        description: "Las máquinas, el monitor, las herramientas y los intereses detrás del trabajo de Gabriel Anzola Tachak.",
      },
      title: "Setup",
      lede: "Las máquinas y herramientas con las que trabajo, y lo que me gusta cuando no estoy trabajando.",
      machinesTitle: "Máquinas",
      toolsTitle: "Herramientas",
      interestsTitle: "Intereses",
      archBtw: "(I use arch btw)",
      keys: { chip: "Chip", cpu: "CPU", gpu: "GPU", memory: "Memoria", storage: "Disco", screen: "Pantalla" },
      mac: { kind: "Portátil", sub: "macOS Tahoe" },
      desktop: { kind: "Escritorio", sub: "CachyOS · Arch Linux" },
      display: { title: "Monitor", sub: "2 560×1 440 · 75 Hz · compartido entre ambas máquinas" },
      tools: [
        { label: "Editor", name: "Antigravity IDE", note: "y VSCode" },
        { label: "Navegador", name: "Zen Browser", note: "(Firefox manda)" },
        { label: "Shell", name: "fish", note: "" },
        { label: "IA", name: "Claude Code", note: "y Antigravity CLI" },
      ],
    },
    interests: [
      {
        title: "IA local y de código abierto",
        desc: "Corro modelos locales con Ollama y sigo el ecosistema de IA de código abierto. Prefiero herramientas que dejan los datos en hardware que controlo, y me importa que la IA se desarrolle de forma ética y sostenible.",
        tags: ["Ollama", "open source", "privacidad", "LLMs locales"],
      },
      {
        title: "La era ARM",
        desc: "Me interesa cómo los diseños RISC están cambiando la computación personal. Apple Silicon demostró que funciona; ahora Nvidia DGX Spark y los portátiles con ARM lo llevan a más gente.",
        tags: ["RISC", "ARM", "Apple Silicon", "DGX Spark"],
      },
      {
        title: "Música y vinilos",
        desc: "Rock, pop, indie y electrónica. Colecciono vinilos.",
        tags: ["Rock", "Indie", "Electro", "vinilos"],
      },
      {
        title: "Videojuegos",
        desc: "Nintendo Switch para Mario y Zelda. Steam para juegos AAA de un jugador y plataformeros indie.",
        tags: ["Nintendo Switch", "Steam", "Zelda", "indie"],
      },
    ],
    lfm: {
      title: "Lo último que escuché",
      nowPlaying: "Escuchando ahora",
      lastPlayed: "Última reproducción",
      profile: "Perfil de Last.fm",
    },
  },
} as const;

export type Translations = (typeof translations)[Lang];
