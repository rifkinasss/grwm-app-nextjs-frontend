import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GRWM | Get Ready With Me",
    short_name: "GRWM",
    description: "Portal pembelajaran Sales Astra Motor Kaltim 1.",
    lang: "id",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f6fa",
    theme_color: "#e60012",
    icons: [
      { src: "/brand/grwm-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/grwm-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
