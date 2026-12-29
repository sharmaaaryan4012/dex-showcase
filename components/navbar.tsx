"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BetaButton } from "@/components/beta-button";
import { Logo } from "@/components/logo";
import { betaLink, portfolio } from "@/lib/site";

const links = [
  { name: "How it works", href: "/#note" },
  { name: "Privacy", href: "/#privacy" },
  { name: "Support", href: "/support/" },
];

const bar = "mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 md:px-10";
const textButton = "-mr-2 flex min-h-11 items-center px-2 text-[17px]";

export default function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // The menu only exists on phones. Close it if the window grows past that size.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <nav aria-label="Main" className={bar}>
        <HomeLink />
        <div className="hidden items-center gap-8 text-[15px] md:flex">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="flex min-h-11 items-center hover:text-quiet">
              {link.name}
            </Link>
          ))}
          <a href={portfolio} className="flex min-h-11 items-center hover:text-quiet">
            saaryan.com
          </a>
          <a
            href={betaLink}
            className="inline-flex min-h-11 items-center rounded-lg bg-ink px-4 font-semibold text-paper transition-opacity hover:opacity-85"
          >
            Join the beta
          </a>
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className={`${textButton} md:hidden`}
        >
          Menu
        </button>
      </nav>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-paper text-ink open:flex"
      >
        <div className={`${bar} w-full shrink-0 border-b border-line`}>
          <HomeLink onClick={close} />
          <button type="button" onClick={close} className={textButton}>
            Close
          </button>
        </div>
        <div className="flex grow flex-col justify-between gap-8 px-5 pb-8 pt-6">
          <ul className="border-b border-line text-[26px] font-semibold tracking-[-0.015em]">
            {links.map((link) => (
              <li key={link.name} className="border-t border-line">
                <Link href={link.href} onClick={close} className="flex min-h-16 items-center">
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="border-t border-line">
              <a href={portfolio} className="flex min-h-16 items-center">
                saaryan.com
              </a>
            </li>
          </ul>
          <BetaButton className="w-full" />
        </div>
      </dialog>
    </header>
  );
}

function HomeLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" aria-label="Howdy, home" onClick={onClick} className="flex min-h-11 min-w-11 items-center">
      <Logo className="h-[34px] w-auto" />
    </Link>
  );
}
