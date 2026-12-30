import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  return (
    <Link
      href="/#top"
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label={`${site.name} — back to top`}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-sky-500 shadow-md shadow-accent/25 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 6.5h15M12 6.5v13"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="2.3" fill="#5EEAD4" />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? "text-white" : "text-navy-900"
        }`}
      >
        Tolvex{" "}
        <span className={inverted ? "text-sky-300" : "text-accent"}>Digital</span>
      </span>
    </Link>
  );
}
