import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ink & Summit Methods · 辰圻在野 方法拓扑",
    short_name: "Ink & Summit",
    description:
      "Discover creative humanities research methods through an interactive, outdoor-themed visual topology.",
    start_url: "/",
    display: "standalone",
    background_color: "#f2ecd9",
    theme_color: "#1b360e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
