import { Heading, Lead, Rows, Section, Split } from "@/components/home/section";
import { Phone, Screen } from "@/components/phone";

export function Profile() {
  return (
    <Section>
      <Split
        phoneFirst
        phone={
          <Phone>
            <Screen
              shot={{
                light: "/media/profile-light.webp",
                dark: "/media/profile-dark.webp",
                alt: "Jane Doe’s page in Howdy, with Now, Sparks and People.",
              }}
            />
          </Phone>
        }
      >
        <Heading>Everyone gets one page.</Heading>
        <Lead>The same sections in the same order, so you always know where to look.</Lead>
        <Rows
          termWidth="lg:w-[150px]"
          items={[
            ["Now", "The main thing going on for them."],
            ["Sparks", "What they love to talk about."],
            ["People", "Partners, children and friends, by name."],
            ["Good to Know", "How they like to be reached, and what to avoid."],
            ["And the rest", "Timeline, Work, Education, Places and Dates."],
          ]}
        />
      </Split>
    </Section>
  );
}
