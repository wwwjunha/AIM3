import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AI Virtual Science Lab",
    short_name: "Science Lab",
    description: "게임처럼 배우는 AI 가상 과학실험실",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#cda349",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
