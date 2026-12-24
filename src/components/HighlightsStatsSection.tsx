import { BUSINESS_HIGHLIGHTS, BUSINESS_STATS } from '../data/salonData';

export default function HighlightsStatsSection() {
  return (
    <section
      id="highlights"
      className="bg-[#F7F5F0] py-20 text-[#1C1917] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#8C6830]">
            Why Choose Atelier Velour
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-tight text-[#0E0D0C] [text-wrap:balance]">
            Trusted by Thousands Across Every Visit
          </h2>
        </div>

        {/* Customer Statistics Strip */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-y border-[#DCD6CA] py-10 lg:grid-cols-4">
          {BUSINESS_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-[clamp(2.25rem,3.5vw,3.25rem)] font-semibold leading-none text-[#0D2118] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#1C1917]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Business Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_HIGHLIGHTS.map((highlight) => (
            <div key={highlight.number} className="border-t border-[#DCD6CA] pt-5">
              <p className="font-serif text-lg font-medium text-[#8C6830] tabular-nums">
                {highlight.number}.
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#0E0D0C]">
                {highlight.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
