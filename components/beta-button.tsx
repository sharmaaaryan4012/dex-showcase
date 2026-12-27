import { betaLink } from "@/lib/site";

export function BetaButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={betaLink}
      className={`inline-flex min-h-12 items-center justify-center rounded-[10px] bg-ink px-6 text-[17px] font-semibold text-paper transition-opacity hover:opacity-85 ${className}`}
    >
      Join the beta
    </a>
  );
}
