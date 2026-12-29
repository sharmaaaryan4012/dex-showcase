import Link from "next/link";
import { email, github, linkedin, portfolio } from "@/lib/site";

const item = "inline-flex min-h-11 items-center hover:text-quiet";

export function Footer() {
  return (
    <footer className="border-t border-line text-[15px]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-10 gap-y-2 px-5 py-7 md:px-10">
        <div className="flex flex-wrap gap-x-7">
          <Link href="/support/" className={item}>Support</Link>
          <Link href="/privacy/" className={item}>Privacy</Link>
          <Link href="/terms/" className={item}>Terms</Link>
          <a href={`mailto:${email}`} className={item}>Email</a>
          <a href={github} className={item}>GitHub</a>
          <a href={linkedin} className={item}>LinkedIn</a>
        </div>
        <p className="flex flex-wrap items-center gap-x-1.5 text-quiet">
          © {new Date().getFullYear()} Howdy. Made by
          <a href={portfolio} className="inline-flex min-h-11 items-center text-ink hover:text-quiet">
            Aaryan Sharma, saaryan.com
          </a>
        </p>
      </div>
    </footer>
  );
}
