import { BetaButton } from "@/components/beta-button";
import { Heading, Section } from "@/components/home/section";

export function Closing() {
  return (
    <Section>
      <div className="flex flex-col items-center text-center">
        <Heading>Try it on the next person you meet.</Heading>
        <BetaButton className="mt-7" />
        <p className="mt-3 text-[15px] text-quiet">For iPhone with iOS 26 or later</p>
      </div>
    </Section>
  );
}
