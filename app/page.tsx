import type { Metadata } from "next";
import { Briefing } from "@/components/home/briefing";
import { Closing } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { Note } from "@/components/home/note";
import { Privacy } from "@/components/home/privacy";
import { Profile } from "@/components/home/profile";
import { Questions, questions } from "@/components/home/questions";
import { Reminders } from "@/components/home/reminders";
import { Search } from "@/components/home/search";
import { homeDescription, homeTitle, shareTags } from "@/lib/site";

export const metadata: Metadata = shareTags(homeTitle, homeDescription, "/");

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Hero />
      <Note />
      <Profile />
      <Briefing />
      <Reminders />
      <Search />
      <Privacy />
      <Questions />
      <Closing />
    </main>
  );
}
