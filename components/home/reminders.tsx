import { Heading, Lead, Rows, Section } from "@/components/home/section";

export function Reminders() {
  return (
    <Section>
      <div className="flex flex-col gap-5">
        <Heading>What you promised goes to Reminders.</Heading>
        <Lead>
          Howdy listens for timing and picks a sensible moment. You approve each one, and you can change these times.
        </Lead>
      </div>
      <div className="mt-9 lg:mt-12">
        <Rows
          termWidth="lg:w-[420px]"
          items={[
            ["“next week”", "Sunday, 9:00 AM"],
            ["“this weekend”", "Saturday, 10:00 AM"],
            ["“before the pitch”", "The evening before, 9:00 PM"],
            ["No time mentioned", "Tomorrow, 9:00 AM"],
          ]}
        />
      </div>
    </Section>
  );
}
