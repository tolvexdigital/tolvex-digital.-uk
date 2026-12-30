import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "centre";
  light?: boolean;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const centred = align === "centre";

  return (
    <div className={centred ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] ring-1 ${
          light
            ? "bg-white/5 text-sky-300 ring-white/15"
            : "bg-blue-50 text-accent-dark ring-blue-100"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${light ? "bg-teal" : "bg-accent"}`}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-3xl font-bold leading-[1.15] sm:text-[2.65rem] ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
