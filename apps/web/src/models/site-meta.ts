import type { Metadata } from "next";

export const SITE_URL = "https://atelier-dalre.vercel.app";

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "Dalre",
      locale: "ko_KR",
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Dalre — SUBIN YOO, Frontend Developer",
        },
      ],
    },
  };
}
