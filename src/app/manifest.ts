import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — Software & Systems Engineer`,
    short_name: "Amrit",
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#090B0E",
    theme_color: "#090B0E",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
