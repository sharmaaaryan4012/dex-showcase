import { Heading, Lead, Section, Split } from "@/components/home/section";
import { Phone, Screen } from "@/components/phone";

const Picked = ({ children }: { children: React.ReactNode }) => (
  <span className="underline decoration-2 underline-offset-[6px]">{children}</span>
);

export function Note() {
  return (
    <Section id="note">
      <Split
        phone={
          <Phone>
            <Screen
              shot={{
                light: "/media/review-light.webp",
                dark: "/media/review-dark.webp",
                alt: "Howdy review screen. Is this the right contact? Jane Doe is selected. Reminder: send the deck to Jane, Sunday, 9:00 AM. Now: expecting a daughter, March 2027. Sparks: training for the Chicago marathon.",
              }}
            />
          </Phone>
        }
      >
        <Heading>Say it the way you’d tell a friend.</Heading>
        <blockquote className="text-pretty text-[25px] leading-[1.42] tracking-[-0.012em] lg:text-[34px]">
          “Just had coffee with <Picked>Jane Doe</Picked>. She’s <Picked>expecting a daughter in March</Picked>, probably
          Emma. She’s <Picked>training for the Chicago Marathon</Picked>. I said I’d{" "}
          <Picked>send her the deck next week</Picked>.”
        </blockquote>
        <Lead>
          Howdy sorts the note and shows you what it understood. Nothing reaches a profile until you save it, and every
          save can be undone.
        </Lead>
        <p className="text-[15px] text-quiet">Jane is a made-up person. The note and the result are real.</p>
      </Split>
    </Section>
  );
}
