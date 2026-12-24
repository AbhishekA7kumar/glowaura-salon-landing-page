import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/salonData';

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Display 3 testimonials sequentially with wrap-around on desktop
  const visible = [0, 1, 2].map((offset) => TESTIMONIALS[(startIndex + offset) % total]);

  return (
    <section
      id="testimonials"
      className="bg-[#EFECE5] py-20 text-[#1C1917] sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#8C6830]">
              Customer Testimonials
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-tight text-[#0E0D0C] [text-wrap:balance]">
              Words From Our Clients
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="mr-1 text-xs font-medium text-[#57534E] tabular-nums">
              {String(startIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#CFC8B9] bg-[#FAF9F6] text-[#0E0D0C] transition-colors hover:border-[#0D2118] hover:bg-[#0D2118] hover:text-[#FAF9F6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2118]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#CFC8B9] bg-[#FAF9F6] text-[#0E0D0C] transition-colors hover:border-[#0D2118] hover:bg-[#0D2118] hover:text-[#FAF9F6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2118]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visible.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className={`flex flex-col justify-between border border-[#DDD6C8] bg-[#FAF9F6] p-7 sm:p-8 ${
                idx > 0 ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#B68E52]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-xs font-medium text-[#57534E] tabular-nums">
                    {item.rating}.0
                  </span>
                </div>

                <blockquote className="mt-5 font-serif text-xl leading-relaxed text-[#1C1917]">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-7 border-t border-[#E6E0D4] pt-4">
                <p className="text-sm font-semibold text-[#0E0D0C]">{item.name}</p>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  <span>{item.service}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.date}</span>
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
