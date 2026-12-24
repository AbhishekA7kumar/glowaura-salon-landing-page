import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SALON_SERVICES,
  type SalonService,
  type ServiceCategory,
  formatINR,
} from '../data/salonData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin-makeup', label: 'Skin & Makeup' },
  { id: 'grooming', label: 'Grooming' },
];

function GroomingArtworkPlate() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F2A1E] via-[#0B1F16] to-[#163226] p-6">
      <div
        className="pointer-events-none absolute inset-3 border border-[#C9A46B]/25"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 180 120"
        className="h-24 w-36 text-[#C9A46B]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Minimalist grooming shears & comb engraving */}
        <line x1="48" y1="92" x2="128" y2="26" />
        <line x1="128" y1="92" x2="48" y2="26" />
        <circle cx="42" cy="96" r="9" />
        <circle cx="134" cy="96" r="9" />
        <circle cx="88" cy="59" r="3" fill="currentColor" />
        <rect x="64" y="16" width="48" height="10" rx="2" opacity="0.7" />
        <line x1="72" y1="26" x2="72" y2="33" opacity="0.7" />
        <line x1="80" y1="26" x2="80" y2="33" opacity="0.7" />
        <line x1="88" y1="26" x2="88" y2="33" opacity="0.7" />
        <line x1="96" y1="26" x2="96" y2="33" opacity="0.7" />
        <line x1="104" y1="26" x2="104" y2="33" opacity="0.7" />
      </svg>
      <p className="mt-2 font-serif text-lg italic text-[#E7D3B0]">
        Precision Barbering &amp; Care
      </p>
      <p className="mt-1 text-xs text-[#A8B8AF]">
        Beard Sculpt · Hot Towel · Mani-Pedi
      </p>
    </div>
  );
}

function ServiceCard({
  service,
  onSelectService,
}: {
  service: SalonService;
  onSelectService: (serviceTitle: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col border border-[#C9A46B]/18 bg-[#132B20] transition-colors duration-200 hover:border-[#C9A46B]/55">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1F17]">
        {service.isCustomPlate || imgFailed || !service.image ? (
          <GroomingArtworkPlate />
        ) : (
          <img
            src={service.image}
            alt={service.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl font-semibold text-[#FAF9F6]">
            {service.title}
          </h3>
          <span className="text-sm font-semibold text-[#C9A46B] whitespace-nowrap tabular-nums">
            {formatINR(service.priceFrom)}+
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#A8B8AF]">
          <span>{service.categoryLabel}</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">{service.duration}</span>
        </p>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-[#D8E1DC]">
          {service.description}
        </p>

        <div className="mt-4 text-xs text-[#A8B8AF]">
          {service.highlights.join(' · ')}
        </div>

        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className="mt-6 flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#C9A46B] px-5 py-2.5 text-sm font-semibold text-[#0E0D0C] transition-colors hover:bg-[#B89157] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6] cursor-pointer"
        >
          <span>Book {service.title}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="services"
      className="bg-[#0D2118] py-20 text-[#FAF9F6] sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#C9A46B]">
              Signature Offerings
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#FAF9F6] [text-wrap:balance]">
              Our Signature <span className="italic font-medium text-[#C9A46B]">Services</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C9D4CE] sm:text-base">
              Six specialized departments under one roof—tailored equally for men
              and women with transparent starting rates.
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter salon services"
            className="flex flex-wrap items-center gap-1 border border-[#C9A46B]/20 bg-[#0A1912] p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] ${
                    isActive
                      ? 'bg-[#C9A46B] text-[#0E0D0C]'
                      : 'text-[#C9D4CE] hover:text-[#FAF9F6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
