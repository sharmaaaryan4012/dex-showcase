import { Heading, Rows, Section } from "@/components/home/section";

/** Also published as FAQPage data for search engines in `app/page.tsx`. */
export const questions: [string, string][] = [
  ["When can I try it?", "The beta will run through TestFlight. Ask to join and I’ll email you when it opens."],
  ["What do I need?", "An iPhone with iOS 26 or later."],
  [
    "Does it work without a signal?",
    "Yes. Notes wait on your iPhone and are read once you’re back online. Search by name, company or group works offline.",
  ],
  [
    "Can Howdy send emails?",
    "Yes, if you ask for one in a note. You check the draft first. It opens in Mail, or you connect Gmail so that Howdy can send it when you tap Send. Howdy asks Google only for your Gmail address and permission to send. It can’t read your email.",
  ],
  ["Does it sync between devices?", "Not yet. Profiles live on one iPhone and in its backups."],
];

export function Questions() {
  return (
    <Section>
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-[104px]">
        <div className="lg:w-[300px] lg:shrink-0">
          <Heading>Questions</Heading>
        </div>
        <div className="min-w-0 flex-1">
          <Rows items={questions} termWidth="lg:w-[260px]" />
        </div>
      </div>
    </Section>
  );
}
