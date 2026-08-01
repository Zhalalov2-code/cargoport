import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MB Cargoport",
    short_name: "Cargoport",
    description:
      "Cargo logistics company based in Vilnius — sea and air freight, customs handling, door-to-door delivery.",
    start_url: "/lt",
    display: "standalone",
    background_color: "#030713",
    theme_color: "#030713",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
