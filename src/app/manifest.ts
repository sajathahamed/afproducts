import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description:
      "Premium Sri Lankan pickles and red rice flour. Order via WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#1a2b44",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
