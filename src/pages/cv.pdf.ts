import type { APIRoute } from "astro";
import { buildCv } from "../cv/pdf";

// English CV, generated from src/data/profile.ts.
export const GET: APIRoute = async () => new Response(await buildCv("en"), { headers: { "Content-Type": "application/pdf" } });
