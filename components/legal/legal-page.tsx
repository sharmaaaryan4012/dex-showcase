import Link from "next/link";

export type LegalSection = { heading: string; body: React.ReactNode };

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 md:px-10 md:py-24">
      <h1 className="text-[44px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[72px]">{title}</h1>
      <p className="mt-6 max-w-[680px] text-lg leading-normal text-quiet md:text-xl">{intro}</p>
      <p className="mt-4 text-[15px] text-quiet">Updated {updated}</p>
      <div className="mt-12 border-b border-line md:mt-16">
        {sections.map((section) => (
          <section key={section.heading} className="border-t border-line py-7 lg:flex lg:gap-14">
            <h2 className="text-xl font-semibold leading-snug lg:w-[320px] lg:shrink-0">{section.heading}</h2>
            <div className="mt-3 max-w-[680px] space-y-3 text-[17px] leading-relaxed text-quiet lg:mt-0 [&_a:hover]:text-quiet [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
              {section.body}
            </div>
          </section>
        ))}
      </div>
      <Link href="/" className="mt-8 inline-flex min-h-11 items-center text-[17px] underline underline-offset-4 hover:text-quiet">
        Back to Howdy
      </Link>
    </main>
  );
}
