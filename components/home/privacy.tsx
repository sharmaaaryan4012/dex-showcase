import Link from "next/link";
import { Heading, Section } from "@/components/home/section";

function Side({ title, summary, items }: { title: string; summary: string; items: string[] }) {
  return (
    <div className="min-w-0 flex-1">
      <h3 className="text-2xl font-semibold leading-tight">{title}</h3>
      <p className="mt-2 text-[17px] leading-normal text-quiet md:min-h-[4.5em] lg:min-h-[3em]">{summary}</p>
      <ul className="mt-5 border-b border-line text-lg leading-[1.4]">
        {items.map((item) => (
          <li key={item} className="border-t border-line py-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Privacy() {
  return (
    <Section id="privacy">
      <Heading>What stays on your iPhone, and what doesn’t.</Heading>
      <div className="mt-10 flex flex-col gap-12 md:flex-row lg:mt-14 lg:gap-20">
        <Side
          title="Stays on your iPhone"
          summary="Howdy has no accounts and no database of your people."
          items={[
            "Every profile Howdy builds",
            "Your contact list",
            "Your calendar",
            "Searches by name, company or group",
          ]}
        />
        <Side
          title="Sent to read a note or write an email"
          summary="Only after you agree. Read by Google Gemini, which may use it to improve Google’s products. Not saved by Howdy."
          items={[
            "The recording or text of the note",
            "What Howdy already knows, when you add to someone’s page or say their full name",
            "For an email, first names and what your note says about the meeting",
            "The date, and your city if you allow location",
            "The words of a search that nobody matches",
          ]}
        />
      </div>
      <p className="mt-10 text-lg leading-normal text-quiet lg:mt-14">
        Turn Gemini off, export everything or erase it all from Settings. The full list is in the{" "}
        <Link href="/privacy/" className="text-ink underline underline-offset-4 hover:text-quiet">
          Privacy Policy
        </Link>
        .
      </p>
    </Section>
  );
}
