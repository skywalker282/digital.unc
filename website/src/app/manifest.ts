import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "MyUNC",
    short_name: "MyUNC",
    description: "L’Union pour la Nation Congolaise, partout avec vous.",
    lang: "fr-CD",
    start_url: "/fr",
    scope: "/",
    display: "standalone",
    background_color: "#c71932",
    theme_color: "#c71932",
    categories: ["news", "social"],
    icons: [
      {
        src: "/icons/myunc-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/myunc-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/myunc-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Actualités",
        short_name: "Actualités",
        url: "/fr/actualites",
        icons: [{ src: "/icons/myunc-192.png", sizes: "192x192" }],
      },
      {
        name: "Nous rejoindre",
        short_name: "Rejoindre",
        url: "/fr/rejoindre",
        icons: [{ src: "/icons/myunc-192.png", sizes: "192x192" }],
      },
    ],
  };
}
