import Image from "next/image";
import type { Project } from "@/lib/site";

type ProjectMockupProps = {
  variant: Project["mockup"];
  large?: boolean;
};

/**
 * Pure CSS browser mockups keep the portfolio fast, crisp on every screen,
 * and free from heavy screenshot assets. Swap in real <Image /> screenshots when ready.
 */
export function ProjectMockup({ variant, large = false }: ProjectMockupProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-200/90 bg-white ${
        large ? "shadow-2xl shadow-slate-900/15" : "shadow-lg shadow-slate-900/10"
      }`}
      aria-hidden="true"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 h-3.5 flex-1 max-w-36 rounded bg-white ring-1 ring-slate-200" />
      </div>

      {variant === "school" ? (
        <div className="relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#f5f8ff] via-white to-[#eaf0ff] px-6 py-8 sm:min-h-[208px]">
          <div
            className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#061d7b]/5 blur-3xl"
            aria-hidden="true"
          />
          <Image
            src="/school-crest.png"
            alt=""
            width={207}
            height={260}
            className={`relative object-contain drop-shadow-md ${large ? "h-28 w-auto sm:h-36" : "h-20 w-auto sm:h-24"}`}
          />
          <div className={`relative text-center ${large ? "mt-5" : "mt-4"}`}>
            <p
              className={`font-serif font-bold leading-none text-[#061d7b] ${
                large ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"
              }`}
            >
              The Professionals&apos;
            </p>
            <span
              className="mx-auto mt-2 block h-[2px] w-28 bg-gradient-to-r from-[#ed1c24] via-[#21348e] to-transparent"
              aria-hidden="true"
            />
            <p
              className={`mt-1.5 font-extrabold uppercase tracking-[0.24em] text-[#00135f] ${
                large ? "text-[10px]" : "text-[8px]"
              }`}
            >
              School/Academy
            </p>
          </div>
        </div>
      ) : null}

      {variant === "trades" ? (
        <div className="bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-teal text-[8px] font-black text-white">
                T
              </span>
              <span className="text-[10px] font-extrabold text-navy-900">Thames Heating &amp; Gas</span>
            </div>
            <span className="rounded-full bg-teal/10 px-2 py-0.5 text-[8px] font-bold text-teal">
              24/7 Emergency
            </span>
          </div>
          <div className="grid grid-cols-[1.2fr_0.8fr] bg-navy-900 text-white">
            <div className="p-4">
              <span className="text-[8px] font-bold uppercase tracking-wider text-teal">
                ★★★★★ Local Engineers
              </span>
              <p className="mt-1.5 font-display text-sm font-extrabold leading-snug sm:text-base">
                Warm home. Fast fix. No fuss.
              </p>
              <p className="mt-1.5 text-[8px] leading-relaxed text-slate-300">
                Boiler repairs &amp; servicing across London and the South East.
              </p>
              <div className="mt-3 flex gap-1.5">
                <span className="rounded bg-teal px-2.5 py-1 text-[8px] font-bold text-white">
                  Book an Engineer
                </span>
                <span className="rounded border border-white/25 px-2 py-1 text-[8px] font-semibold">
                  Services
                </span>
              </div>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-teal via-teal to-navy-800 p-3">
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
              <div className="relative rounded-lg bg-white/15 p-2 backdrop-blur-sm">
                <p className="text-[8px] font-bold text-white">Boiler Service</p>
                <p className="mt-1 text-[10px] font-black text-white">24/7 Cover</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 px-4 py-3">
            {["Gas Safe", "5-Year Warranty", "Same-Day"].map((badge) => (
              <div key={badge} className="flex items-center gap-1 text-[9px] font-bold text-navy-800">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {variant === "retail" ? (
        <div className="bg-[#FAF8F5]">
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="font-serif text-xs font-bold tracking-tight text-stone-800">
              ATELIER <span className="font-normal italic text-stone-500">Living</span>
            </span>
            <div className="flex items-center gap-2 text-[8px] font-medium text-stone-500">
              <span className="hidden sm:inline">Collection</span>
              <span className="rounded-full bg-stone-900 px-2 py-0.5 text-[7px] text-white">Shop</span>
            </div>
          </div>
          <div className="px-4 pb-4">
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-2">
              <div className="rounded-lg bg-gradient-to-br from-stone-200 via-[#E8E2D8] to-stone-300 p-3">
                <p className="font-serif text-sm font-bold leading-tight text-stone-900 sm:text-base">
                  Timeless pieces for modern homes.
                </p>
                <span className="mt-3 inline-block rounded-full bg-stone-900 px-2.5 py-1 text-[8px] font-semibold text-white">
                  Shop Collection
                </span>
              </div>
              <div className="rounded-lg bg-gradient-to-br from-[#CBD5E1] to-[#94A3B8] p-2">
                <div className="h-full w-full rounded bg-gradient-to-tr from-stone-100/70 to-transparent ring-1 ring-white/30" />
              </div>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <div className="rounded bg-[#E2DDD4] p-2.5">
                <span className="block h-4 w-4 rounded-full bg-stone-500/40" />
              </div>
              <div className="rounded bg-[#DCE3EA] p-2.5">
                <span className="block h-4 w-4 rounded-sm bg-slate-500/30" />
              </div>
              <div className="rounded bg-[#E8E2DA] p-2.5">
                <span className="block h-4 w-4 rounded-full bg-amber-700/20" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
