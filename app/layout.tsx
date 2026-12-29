import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Footer } from "@/components/footer";
import Navbar from "@/components/navbar";
import { github, homeDescription, homeTitle, linkedin, portfolio, siteUrl } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Howdy",
  alternateName: "Howdy Personal Relationship Manager",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "iOS 26 or later",
  url: `${siteUrl}/`,
  image: `${siteUrl}/howdy-preview.png`,
  featureList: [
    "Voice or typed notes about the people you meet, turned into profile details",
    "Review every detail before it is saved, and undo any save",
    "Follow-up reminders timed from how you said them",
    "A notification with what you know about someone before you meet them",
    "Search by name, company or group, such as big tech or big law, offline",
  ],
  description: homeDescription,
  author: {
    "@type": "Person",
    name: "Aaryan Sharma",
    url: portfolio,
    sameAs: [github, linkedin],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: "%s | Howdy" },
  description: homeDescription,
  applicationName: "Howdy",
  category: "productivity",
  keywords: [
    "personal relationship manager",
    "personal CRM",
    "networking app",
    "voice notes",
    "relationship notes",
    "follow-up reminders",
    "Howdy",
    "iPhone app",
    "Aaryan Sharma",
  ],
  authors: [{ name: "Aaryan Sharma", url: portfolio }],
  creator: "Aaryan Sharma",
  publisher: "Aaryan Sharma",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: "/images/howdy-icon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/images/howdy-icon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/images/howdy-icon-light.png",
  },
};

export const dynamic = "force-static";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
