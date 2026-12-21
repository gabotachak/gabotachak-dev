// Builds the CV PDF from src/data/profile.ts. Served at /cv.pdf (English) and /es/cv.pdf (Spanish):
// `astro dev` regenerates it on every request, `astro build` writes it into dist/ on every deploy.
// No browser involved: pdfmake lays out the document and embeds Merriweather from @fontsource.
import fs from "node:fs";
import path from "node:path";
import pdfmake from "pdfmake";
import type { Lang } from "../i18n/translations";
import { translations } from "../i18n/translations";
import type { SkillCategory } from "../data/profile";
import { person, summary, jobs, cvProjects, education, languages, skills, fmtMonth, present } from "../data/profile";

const labels = {
  en: {
    summary: "Summary",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    skills: "Skills (self-assessed, 1 to 5)",
    tech: "Tech",
    category: "Category",
    skill: "Skill / Tool",
    rating: "Rating",
    cats: {
      languages: "Languages",
      frameworks: "Frameworks",
      protocols: "Protocols",
      databases: "Databases",
      cloud: "Cloud / DevOps",
      security: "Security",
      ai: "AI / LLM",
      tools: "Tools",
    },
  },
  es: {
    summary: "Perfil",
    experience: "Experiencia",
    projects: "Proyectos",
    education: "Educación",
    skills: "Habilidades (autoevaluadas, de 1 a 5)",
    tech: "Tecnologías",
    category: "Categoría",
    skill: "Habilidad / Herramienta",
    rating: "Nivel",
    cats: {
      languages: "Lenguajes",
      frameworks: "Frameworks",
      protocols: "Protocolos",
      databases: "Bases de datos",
      cloud: "Cloud / DevOps",
      security: "Seguridad",
      ai: "IA / LLM",
      tools: "Herramientas",
    },
  },
} satisfies Record<Lang, Record<string, unknown>>;

const INK = "#1a1a1a";
const SOFT = "#444444";
const RULE = "#d0d0d0";

// Keep "1 000 000" on one line, as the site does.
const nb = (s: string) => s.replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0");

let fontsReady = false;
function loadFonts() {
  if (fontsReady) return;
  const dir = path.join(process.cwd(), "node_modules", "@fontsource", "merriweather", "files");
  const files = { normal: "latin-400-normal", bold: "latin-700-normal", italics: "latin-400-italic", bolditalics: "latin-700-italic" };
  for (const f of Object.values(files)) {
    pdfmake.sharedVirtualfs.writeFileSync(f, fs.readFileSync(path.join(dir, `merriweather-${f}.woff`)));
  }
  pdfmake.setFonts({ Merriweather: files });
  // Everything the document needs is in memory; never fetch or read anything else.
  pdfmake.setUrlAccessPolicy(() => false);
  pdfmake.setLocalAccessPolicy(() => false);
  fontsReady = true;
}

const sectionTitle = (text: string) => ({
  stack: [
    { text: text.toUpperCase(), style: "section" },
    { canvas: [{ type: "line", x1: 0, y1: 0, x2: 522, y2: 0, lineWidth: 0.5, lineColor: RULE }], margin: [0, 2, 0, 6] },
  ],
});

export async function buildCv(lang: Lang): Promise<ArrayBuffer> {
  loadFonts();
  const l = labels[lang];
  const to = translations[lang].experience.to;

  const contactLine = [
    { text: person.email, link: `mailto:${person.email}` },
    " · ",
    { text: person.phone, link: `tel:${person.phone.replace(/\s/g, "")}` },
    " · ",
    { text: person.linkedin, link: `https://${person.linkedin}` },
    " · ",
    { text: person.web, link: `https://${person.web}` },
  ];
  // "native" reads as a word, "B2" stays a CEFR code.
  const langs = languages.map((x) => `${x.name[lang]} (${x.cefr ?? x.level[lang].toLowerCase()})`).join(", ");

  const experience = jobs.map((j) => ({
    unbreakable: j.bullets[lang].length <= 3,
    margin: [0, 0, 0, 8],
    stack: [
      { text: [{ text: j.role[lang], bold: true }, { text: ` · ${j.client ? `${j.company}, ${j.client}` : j.company}` }], style: "job" },
      {
        text: `${fmtMonth(lang, j.start)} ${to} ${j.end ? fmtMonth(lang, j.end) : present[lang]} · ${j.mode[lang].join(", ")}`,
        style: "meta",
      },
      { text: `${l.tech}: ${j.tech.join(", ")}`, style: "meta", margin: [0, 0, 0, 3] },
      { ul: j.bullets[lang].map(nb), style: "bullets" },
    ],
  }));

  const projects = {
    ul: cvProjects.map((p) => ({
      text: [
        { text: p.name, bold: true },
        " (",
        { text: p.url, link: `https://${p.url}` },
        "): ",
        nb(p.desc[lang]),
        { text: ` ${l.tech}: ${p.tech.join(", ")}.`, color: SOFT, fontSize: 8.5 },
      ],
    })),
    style: "bullets",
  };

  // Two side-by-side halves of the rated skills, as in the Google Docs CV.
  const rated = skills.filter((s) => s.rating !== null);
  const half = Math.ceil(rated.length / 2);
  const cell = (s: (typeof rated)[number] | undefined) =>
    s ? [{ text: (l.cats as Record<SkillCategory, string>)[s.cat], noWrap: true }, s.name, { text: `${s.rating}/5`, alignment: "right" }] : ["", "", ""];
  const head = (t: string, right = false) => ({ text: t, bold: true, alignment: right ? "right" : "left" });
  const skillRows = Array.from({ length: half }, (_, i) => [...cell(rated[i]), ...cell(rated[i + half])]);

  const doc = {
    pageSize: "LETTER",
    pageMargins: [45, 36, 45, 36],
    info: { title: `${person.name} · ${person.headline[lang]}`, author: person.name, subject: "CV" },
    defaultStyle: { font: "Merriweather", fontSize: 9, color: INK, lineHeight: 1.2 },
    styles: {
      name: { fontSize: 17, bold: true },
      headline: { fontSize: 10.5, color: "#333333", margin: [0, 2, 0, 4] },
      contact: { fontSize: 8.5, color: "#333333" },
      section: { fontSize: 10.5, bold: true, characterSpacing: 0.8, margin: [0, 12, 0, 0] },
      job: { fontSize: 9.5, margin: [0, 0, 0, 1] },
      meta: { fontSize: 8.5, color: SOFT },
      bullets: { margin: [0, 0, 0, 0] },
      table: { fontSize: 8.5 },
    },
    content: [
      { text: person.name, style: "name" },
      { text: person.headline[lang], style: "headline" },
      { text: contactLine, style: "contact" },
      { text: `${person.location[lang]} · ${langs}`, style: "contact" },

      sectionTitle(l.summary),
      { text: nb(summary[lang]) },

      sectionTitle(l.experience),
      ...experience,

      sectionTitle(l.projects),
      projects,

      sectionTitle(l.education),
      { text: `${education.degree[lang]}, ${education.school} (${education.period[lang]})` },
      { ul: [education.note[lang]], style: "bullets" },

      sectionTitle(l.skills),
      {
        style: "table",
        unbreakable: true,
        table: {
          headerRows: 1,
          widths: ["auto", "*", "auto", "auto", "*", "auto"],
          body: [[head(l.category), head(l.skill), head(l.rating, true), head(l.category), head(l.skill), head(l.rating, true)], ...skillRows],
        },
        layout: {
          hLineWidth: (i: number) => (i === 1 ? 0.5 : 0),
          vLineWidth: () => 0,
          hLineColor: () => RULE,
          paddingLeft: () => 3,
          paddingRight: () => 6,
          paddingTop: () => 1.5,
          paddingBottom: () => 1.5,
        },
      },
    ],
  };

  const buf = await pdfmake.createPdf(doc).getBuffer();
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}
