import { Heading, Lead, Section, Split } from "@/components/home/section";
import { Phone, Screen } from "@/components/phone";

const groups = [
  "Big Tech", "FAANG", "Magnificent Seven", "AI Labs", "Big Four", "MBB", "Consulting", "Big Law",
  "Bulge Bracket", "Elite Boutiques", "Private Equity", "Venture Capital", "Quant and Hedge Funds", "Ivy League",
  "M7 Business Schools", "T14 Law Schools",
];

export function Search() {
  return (
    <Section>
      <Split
        phone={
          <Phone>
            <Screen
              shot={{
                light: "/media/search-light.webp",
                dark: "/media/search-dark.webp",
                alt: "Searching Howdy for VC finds Ben Walker, Partner at Andreessen Horowitz, and Mark Taylor, Partner at Sequoia Capital.",
              }}
            />
          </Phone>
        }
      >
        <Heading>Search “VC” and see who you know in venture.</Heading>
        <Lead>
          Search by name, company or anything in a note. Howdy also knows these groups, so one word finds everyone in
          them, even offline.
        </Lead>
        <ul aria-label="Groups Howdy knows" className="grid grid-cols-2 gap-x-8 border-b border-line text-base lg:text-lg">
          {groups.map((group) => (
            <li key={group} className="border-t border-line py-[11px]">
              {group}
            </li>
          ))}
        </ul>
      </Split>
    </Section>
  );
}
