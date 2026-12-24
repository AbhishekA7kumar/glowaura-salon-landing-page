import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/salonData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#FAF9F6] py-20 text-[#1C1917] sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-medium tracking-wider text-[#8C6830]">
            Common Questions
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-tight text-[#0E0D0C] [text-wrap:balance]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#DDD7CB] border-y border-[#DDD7CB]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0D2118] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2118] cursor-pointer"
                >
                  <span className="font-serif text-xl font-semibold leading-snug text-[#0E0D0C] sm:text-2xl">
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D6D0C4] text-[#0D2118]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-10 text-sm leading-relaxed text-[#44403C] sm:text-base"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
