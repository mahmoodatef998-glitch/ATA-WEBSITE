import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand}: Switchgear, Control Panels & Cables`,
    short_name: site.brand,
    start_url: "/en",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0b2545",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
