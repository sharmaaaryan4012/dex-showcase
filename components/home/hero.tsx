import { AppDemo } from "@/components/app-demo";
import { BetaButton } from "@/components/beta-button";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col items-center px-5 pb-[72px] pt-14 text-center md:px-10 md:pb-28 md:pt-24">
      <h1 className="text-balance text-[52px] font-semibold leading-none tracking-[-0.035em] md:text-[80px] lg:text-[112px]">
        Remember everyone.
      </h1>
      <p className="mt-6 max-w-[620px] text-balance text-[19px] leading-[1.42] text-quiet md:mt-7 md:text-2xl md:leading-[1.42]">
        Talk for a minute after you meet someone. Howdy keeps what matters and shows it to you before you see them again.
      </p>
      <BetaButton className="mt-6 md:mt-7" />
      <p className="mt-3 text-[15px] text-quiet">For iPhone with iOS 26 or later</p>
      <AppDemo />
    </section>
  );
}
