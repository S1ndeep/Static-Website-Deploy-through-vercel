import type { Metadata } from "next";
import { school, sharingImage } from "@/data/horizons";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${school.name}`, description, url: path,
      siteName: school.name, type: "website", locale: "en_IN",
      images: [{ url: sharingImage, width: 1200, height: 630, alt: "Sri Chanukya School campus" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [sharingImage] },
  };
}
