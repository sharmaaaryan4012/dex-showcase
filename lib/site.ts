import type { Metadata } from "next";

export const siteUrl = "https://howdy.saaryan.com";
export const email = "sharmaaaryan4012@gmail.com";

/** Every "Join the beta" button uses this. Swap it for the TestFlight link when the beta opens. */
export const betaLink = `mailto:${email}?subject=Howdy%20beta`;

export const portfolio = "https://www.saaryan.com/";
export const github = "https://github.com/sharmaaaryan4012";
export const linkedin = "https://www.linkedin.com/in/sharmaaaryan";

export const homeTitle = "Howdy | Personal Relationship Manager for iPhone";
export const homeDescription =
  "Howdy is a personal relationship manager for iPhone. Record a short voice note after you meet someone, check what Howdy heard, and see it again before your next meeting.";

const previewImage = {
  url: "/howdy-preview.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Howdy on an iPhone, next to the words Remember everyone.",
};

/** Canonical link, Open Graph and Twitter tags for one page, so no page points at another's address. */
export function shareTags(title: string, description: string, path: string): Metadata {
  return {
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Howdy",
      url: `${siteUrl}${path}`,
      title,
      description,
      images: [previewImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [previewImage.url] },
  };
}
