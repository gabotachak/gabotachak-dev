import type { APIRoute } from "astro";
import { translations } from "../i18n/translations";
import { person, jobs, education, languages, skills, alsoUsed, fmtMonth, present } from "../data/profile";

// llms.txt, generated from src/data/profile.ts so it never drifts from the site or the CV.
const cats = translations.en.stackTable.categories;
const catOrder = [...new Set(skills.map((s) => s.cat))];
const stack = catOrder
  .map(
    (c) =>
      `- ${cats[c]}: ${skills
        .filter((s) => s.cat === c)
        .map((s) => s.name)
        .join(", ")}`,
  )
  .join("\n");

const experience = jobs
  .map((j) => {
    const employer = j.client ? `${j.company} / ${j.client}` : j.company;
    const end = j.end ? fmtMonth("en", j.end) : present.en.toLowerCase();
    return `- **${employer}** (${fmtMonth("en", j.start)} to ${end}), ${j.role.en}. ${j.line.en}`;
  })
  .join("\n");

const body = `# ${person.name}: Senior Backend Engineer

> Senior backend engineer with 5+ years building APIs and microservices, mostly in Go and Python. Four of those years were on Mercado Libre's identity and access management team. Currently a ${jobs[0].role.en} at ${jobs[0].company}, on fintech projects. Based in Bogotá, Colombia (GMT-5).

## About

- [Portfolio](https://gabotachak.dev/): Profile, experience, projects and skills
- [CV / Resume](https://gabotachak.dev/cv.pdf): Downloadable PDF, generated from the same data as this file (Spanish: https://gabotachak.dev/es/cv.pdf)
- [LinkedIn](https://${person.linkedin}): Professional network
- [GitHub](https://github.com/gabotachak): Open source projects

## Skills

${stack}
- Also used: ${alsoUsed.join(", ")}

## Experience

${experience}

## Projects

- tax-time (private repository, no link): Colombian AI tax advisor that runs 100% locally on Ollama
- [SIA Bridge](https://github.com/gabotachak/sia-unal-bridge): JSON API and web app for Universidad Nacional de Colombia's course system, which has no API of its own. Go, Postgres cache, React. Queries that take about 2 s on the official system come back in about 1 ms
- [pokemon-agent](https://github.com/gabotachak/pokemon-agent): Q-Learning agent that learns to win Pokémon Showdown battles, with K-Means and XGBoost over 484 130 real human battles
- [logi-hyprland](https://github.com/gabotachak/logi-hyprland): Gesture daemon for the Logitech M720 on Hyprland, pure evdev
- [picas-fijas](https://github.com/gabotachak/picas-fijas): Bulls and Cows agent that uses Knuth-style minimax over the 5 040 possible codes

## Education

- ${education.degree.en}, ${education.school} (${education.period.en})

## Contact

- Email: ${person.email}
- LinkedIn: https://${person.linkedin}
- Phone / WhatsApp: ${person.phone}
- Contact card (vCard): https://gabotachak.dev/gabriel-anzola.vcf
- Timezone: GMT-5 (Bogotá, Colombia)
- Languages: ${languages.map((l) => `${l.name.en} (${l.cefr ?? l.level.en.toLowerCase()})`).join(", ")}
`;

export const GET: APIRoute = () => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
