/** Shared layout for the home page, so every section lines up on the same edges and type sizes. */

export function Section({
  id,
  night = false,
  children,
}: {
  id?: string;
  night?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={night ? "bg-night text-[#F5F5F7]" : "border-t border-line"}>
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-10 md:py-[120px]">{children}</div>
    </section>
  );
}

export function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.022em] lg:text-[56px]">
      {children}
    </h2>
  );
}

export function Lead({ night = false, children }: { night?: boolean; children: React.ReactNode }) {
  return (
    <p className={`max-w-[560px] text-pretty text-lg leading-normal lg:text-xl ${night ? "text-[#B9B9BE]" : "text-quiet"}`}>
      {children}
    </p>
  );
}

/** Words on one side, a phone on the other. On small screens the words come first. */
export function Split({
  phone,
  phoneFirst = false,
  children,
}: {
  phone: React.ReactNode;
  phoneFirst?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-11 md:flex-row md:items-center md:gap-12 lg:gap-[104px]">
      <div className="flex min-w-0 flex-1 flex-col gap-7 lg:gap-8">{children}</div>
      <div className={`flex justify-center lg:w-[400px] lg:shrink-0 ${phoneFirst ? "md:order-first" : ""}`}>{phone}</div>
    </div>
  );
}

/** A term and what it means, one per line. */
export function Rows({ items, termWidth }: { items: [string, string][]; termWidth: string }) {
  return (
    <dl className="border-b border-line text-lg leading-[1.45]">
      {items.map(([term, meaning]) => (
        <div key={term} className="border-t border-line py-4 lg:flex lg:gap-8">
          <dt className={`font-semibold lg:shrink-0 ${termWidth}`}>{term}</dt>
          <dd className="mt-1 text-quiet lg:mt-0">{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
