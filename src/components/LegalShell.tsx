import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

type LegalShellProps = {
  title: string;
  updated: string;
  intro: string;
  children: React.ReactNode;
};

export function LegalShell({ title, updated, intro, children }: LegalShellProps) {
  return (
    <div className="bg-offwhite py-16 sm:py-20">
      <div className="container-page max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent-dark hover:text-navy-900"
        >
          Back to home
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
        </Link>

        <header className="mt-8 border-b border-slate-200 pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-dark">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: {updated}</p>
          <p className="mt-5 text-base leading-relaxed text-slate-600">{intro}</p>
        </header>

        <div className="mt-10 space-y-9 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-navy-900">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
