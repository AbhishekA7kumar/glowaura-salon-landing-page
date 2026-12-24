import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  RATE_MENU,
  SALON_CONTACT,
  SALON_PACKAGES,
  formatINR,
} from '../data/salonData';

interface PackagesSectionProps {
  onSelectService: (serviceOption: string) => void;
}

type RateTab = 'hair-colour' | 'skin-makeup-grooming';

export default function PackagesSection({ onSelectService }: PackagesSectionProps) {
  const [activeRateTab, setActiveRateTab] = useState<RateTab>('hair-colour');
  const activeMenuItems = RATE_MENU[activeRateTab];

  return (
    <section
      id="packages"
      className="bg-[#FAF9F6] py-20 text-[#1C1917] sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wider text-[#8C6830]">
            Transparent Pricing · 20% Off First Visit ({SALON_CONTACT.offerCode})
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#0E0D0C] [text-wrap:balance]">
            Salon Packages &amp; Pricing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Curated unisex rituals that combine expert care, lasting results,
            and savings on your first appointment.
          </p>
        </div>

        {/* 3 Featured Packages */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {SALON_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col p-7 sm:p-8 transition-colors ${
                pkg.featured
                  ? 'border border-[#C9A46B] bg-[#0D2118] text-[#FAF9F6]'
                  : 'border border-[#DDD7CB] bg-white text-[#1C1917]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  {pkg.badgeText && (
                    <p className="mb-1.5 text-xs font-semibold text-[#C9A46B]">
                      {pkg.badgeText}
                    </p>
                  )}
                  <h3
                    className={`font-serif text-3xl font-semibold leading-tight ${
                      pkg.featured ? 'text-[#FAF9F6]' : 'text-[#0E0D0C]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                </div>
              </div>

              <p
                className={`mt-2 text-sm leading-relaxed ${
                  pkg.featured ? 'text-[#C9D4CE]' : 'text-[#57534E]'
                }`}
              >
                {pkg.subtitle}
              </p>

              <div className="mt-6 flex items-baseline gap-3">
                <span
                  className={`font-serif text-4xl font-semibold tabular-nums ${
                    pkg.featured ? 'text-[#C9A46B]' : 'text-[#0D2118]'
                  }`}
                >
                  {formatINR(pkg.discountedPrice)}
                </span>
                <span
                  className={`text-sm line-through tabular-nums ${
                    pkg.featured ? 'text-[#9FB0A7]' : 'text-[#78716C]'
                  }`}
                >
                  {formatINR(pkg.regularPrice)}
                </span>
                <span
                  className={`ml-auto text-xs tabular-nums ${
                    pkg.featured ? 'text-[#C9D4CE]' : 'text-[#57534E]'
                  }`}
                >
                  {pkg.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(`${pkg.name} Package`)}
                className={`mt-6 flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] ${
                  pkg.featured
                    ? 'bg-[#C9A46B] text-[#0E0D0C] hover:bg-[#B89157]'
                    : 'bg-[#0D2118] text-[#FAF9F6] hover:bg-[#173628]'
                }`}
              >
                <span>Book Package</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className={`mt-7 border-t pt-6 ${
                  pkg.featured ? 'border-white/15' : 'border-[#E6E1D6]'
                }`}
              >
                <p
                  className={`text-xs font-semibold ${
                    pkg.featured ? 'text-[#C9A46B]' : 'text-[#292524]'
                  }`}
                >
                  What’s included
                </p>
                <ul className="mt-4 space-y-3">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          pkg.featured ? 'text-[#C9A46B]' : 'text-[#0D2118]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          pkg.featured ? 'text-[#E3EBE6]' : 'text-[#44403C]'
                        }
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Individual Service Rate Menu */}
        <div className="mt-20">
          <div className="flex flex-col items-center gap-5 text-center">
            <h3 className="font-serif text-3xl font-semibold text-[#0E0D0C]">
              Service Rate Menu
            </h3>

            <div
              role="tablist"
              aria-label="Service pricing categories"
              className="inline-flex max-w-full flex-wrap justify-center border border-[#DDD7CB] bg-[#F1EDE4] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeRateTab === 'hair-colour'}
                onClick={() => setActiveRateTab('hair-colour')}
                className={`min-h-[40px] px-3.5 sm:px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeRateTab === 'hair-colour'
                    ? 'bg-[#0D2118] text-[#FAF9F6]'
                    : 'text-[#44403C] hover:text-[#0E0D0C]'
                }`}
              >
                Hair &amp; Colour
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeRateTab === 'skin-makeup-grooming'}
                onClick={() => setActiveRateTab('skin-makeup-grooming')}
                className={`min-h-[40px] px-3.5 sm:px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeRateTab === 'skin-makeup-grooming'
                    ? 'bg-[#0D2118] text-[#FAF9F6]'
                    : 'text-[#44403C] hover:text-[#0E0D0C]'
                }`}
              >
                Skin, Makeup &amp; Grooming
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
            {activeMenuItems.map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between gap-4 border-b border-[#E3DDD0] py-5"
              >
                <div className="min-w-0">
                  <p className="text-base font-semibold text-[#0E0D0C]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-[#57534E]">{item.detail}</p>
                  <p className="mt-1.5 text-xs text-[#78716C] tabular-nums">
                    {item.duration}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="font-serif text-2xl font-semibold text-[#0D2118] tabular-nums">
                    {formatINR(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(item.serviceOption)}
                    className="text-xs font-semibold text-[#8C6830] underline decoration-[#C9A46B] underline-offset-4 hover:text-[#0D2118] cursor-pointer"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-[#57534E]">
            Standard rates shown above. First-visit clients receive 20% off with
            code <strong className="text-[#0E0D0C]">{SALON_CONTACT.offerCode}</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
