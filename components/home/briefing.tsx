import { Heading, Lead, Section, Split } from "@/components/home/section";
import { Phone, Screen } from "@/components/phone";

export function Briefing() {
  return (
    <Section night>
      <Split
        phone={
          <Phone onNight>
            <Screen
              shot={{
                light: "/media/lock-screen.webp",
                alt: "iPhone Lock Screen at 11:55 with a Howdy notification about coffee with Jane Doe at 12:00, and the Howdy widget under the clock.",
              }}
            />
          </Phone>
        }
      >
        <Heading>Five minutes before you meet, a quick reminder.</Heading>
        <Lead night>
          When a calendar event includes someone in Howdy, you get a notification with what you know about them. Prefer
          10, 15 or 30 minutes? Change it in Settings.
        </Lead>
        <Lead night>Your next meeting can also sit in a widget on your Lock Screen or Home Screen.</Lead>
      </Split>
    </Section>
  );
}
