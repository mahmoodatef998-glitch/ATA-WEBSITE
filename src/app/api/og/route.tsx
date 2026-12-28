import { ImageResponse } from "next/og";
import { routeFor } from "@/lib/routes";
import { site } from "@/lib/site";

export const runtime = "edge";

/**
 * 1200×630 share image. Looked up by registered path only (no free text, so it can't
 * be abused to render arbitrary content). EN title: the renderer has no Arabic shaping.
 */
/** The white-wordmark logo, bundled with the route (no request to the site itself, which preview protection can block). */
const logo = fetch(new URL("../../../../public/brand/logo-on-dark.svg", import.meta.url))
  .then((r) => r.text())
  .then((svg) => `data:image/svg+xml;base64,${btoa(svg)}`);

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams.get("p") ?? "/";
  const r = routeFor(p) ?? routeFor("/")!;
  const title = r.meta.en.title;
  const label =
    r.kind === "model" || r.path.startsWith("/generators")
      ? "Diesel generating sets"
      : r.kind === "child"
      ? r.path.startsWith("/cables")
        ? "Cables & Wires"
        : "Switchgear & Panels"
      : r.kind === "tool"
        ? "Free engineering tool"
        : r.kind === "article"
          ? "Technical article"
          : "Generators · Switchgear · Control panels";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b2545", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> only */}
          <img src={await logo} width={176} height={140} alt="" />
          <div style={{ fontSize: 28, color: "#93c1f0" }}>{label}</div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#c9d6e8" }}>
          <span>SAIF Zone, Sharjah · UAE</span>
          <span>{site.phone.display}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } },
  );
}
