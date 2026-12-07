import type { Metadata } from "next";
import { campaign } from "./catalog";

export function seo(
  title: string,
  description: string,
  image = campaign("hero"),
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | VÉRAKO`,
      description,
      images: [image],
      type: "website",
    },
  };
}
