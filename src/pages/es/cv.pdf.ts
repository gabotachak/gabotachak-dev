import type { APIRoute } from "astro";
import { buildCv } from "../../cv/pdf";

// Spanish CV, generated from src/data/profile.ts.
export const GET: APIRoute = async () => new Response(await buildCv("es"), { headers: { "Content-Type": "application/pdf" } });
