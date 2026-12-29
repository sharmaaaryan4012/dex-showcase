import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on the Howdy site. Head back to the Howdy home page.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col justify-center px-5 py-14 md:px-10">
      <p className="text-[17px] text-quiet">404</p>
      <h1 className="mt-3 text-[44px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[72px]">
        This page doesn’t exist.
      </h1>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center self-start text-[17px] underline underline-offset-4 hover:text-quiet">
        Go to the Howdy home page
      </Link>
    </main>
  );
}
