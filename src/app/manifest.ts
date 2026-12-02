import type { MetadataRoute } from "next";
import { PERSONAL_DATA } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSONAL_DATA.profile.name} | ${PERSONAL_DATA.profile.title}`,
    short_name: PERSONAL_DATA.profile.name,
    description: PERSONAL_DATA.profile.shortSummary,
    start_url: "/",
    display: "standalone",
    background_color: "#f1eef9",
    theme_color: "#15131c",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
