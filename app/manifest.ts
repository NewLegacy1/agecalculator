import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description:
      "Free online calculators for age, pregnancy due dates, and other life moments.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff8f5",
    theme_color: "#d97757",
  };
}
