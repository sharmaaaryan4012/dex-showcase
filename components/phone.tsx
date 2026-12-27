/** A screen captured from the beta app. `dark` is left out when the picture is the same in both modes. */
export type Shot = { light: string; dark?: string; alt: string };

export function Screen({ shot, eager = false }: { shot: Shot; eager?: boolean }) {
  return (
    <picture>
      {shot.dark && <source srcSet={shot.dark} media="(prefers-color-scheme: dark)" />}
      <img
        src={shot.light}
        alt={shot.alt}
        width={720}
        height={1566}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="block h-full w-full object-cover"
      />
    </picture>
  );
}

const widths = {
  hero: "w-[300px] p-[8px] md:w-[360px] md:p-[10px]",
  section: "w-[280px] p-[8px] md:w-[340px] md:p-[10px]",
};

/** A flat iPhone outline. Corners are percentages of the width, so they keep their shape at both sizes. */
export function Phone({
  children,
  size = "section",
  onNight = false,
}: {
  children: React.ReactNode;
  size?: keyof typeof widths;
  onNight?: boolean;
}) {
  return (
    <div
      className={`max-w-full shrink-0 rounded-[15%/7.11%] ${widths[size]} ${onNight ? "bg-[#3A3A3C]" : "bg-frame"}`}
    >
      <div className="relative aspect-[1206/2622] overflow-hidden rounded-[12.92%/5.94%] bg-paper">
        {children}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[1.6%] h-[4.2%] w-[31.2%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
