const items = [
  "Mobile-First Design",
  "Next.js & Vercel",
  "Local UK SEO",
  "Core Web Vitals",
  "Conversion-Led Pages",
  "Google Business Profile",
  "Speed Optimisation",
  "Ongoing UK Support",
];

export function TrustMarquee() {
  const doubled = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-5"
      aria-label="Our capabilities"
    >
      <div className="marquee-mask">
        <div className="marquee-track flex items-center">
          {doubled.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center">
              <span className="px-6 text-sm font-semibold tracking-wide text-slate-600 sm:text-[15px]">
                {item}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-accent/60"
              >
                <path
                  d="M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3z"
                  fill="currentColor"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
