import { heroModels } from "@/lib/hero-models";

/**
 * The 3D home hero's model rows (src/lib/hero-models.ts), built once at build time and served as a static file,
 * so the home page HTML (and its RSC payload) does not carry them. Fetched on demand by the hero's scripts.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json(heroModels(), { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
