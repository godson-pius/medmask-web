import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Medmask — Anonymous Healthcare",
    short_name: "Medmask",
    description:
      "Anonymous healthcare for the questions you're afraid to ask. Encrypted, judgment-free guidance from verified clinicians.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F7FA",
    theme_color: "#0FA794",
    icons: [
      {
        src: "/medmask-spark.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
