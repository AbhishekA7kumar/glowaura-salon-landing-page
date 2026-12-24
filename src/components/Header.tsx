import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SALON_CONTACT, buildWhatsAppLink } from '../data/salonData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Packages', href: '#packages' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0E0D0C]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0E0D0C]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single clean text element) */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#FAF9F6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] rounded-sm"
        >
          {SALON_CONTACT.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#E7E3DA] hover:text-[#C9A46B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] rounded-sm py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Contact option + primary Book CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={SALON_CONTACT.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[#E7E3DA] hover:text-[#C9A46B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] rounded-sm py-1 tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#C9A46B]" aria-hidden="true" />
            <span>{SALON_CONTACT.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center bg-[#C9A46B] px-5 py-2.5 text-sm font-semibold text-[#0E0D0C] transition-colors hover:bg-[#B89157] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0D0C] cursor-pointer"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#FAF9F6] hover:text-[#C9A46B] transition-colors lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-white/10 bg-[#0E0D0C] px-4 pb-6 pt-4 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 py-3.5 text-base font-medium text-[#E7E3DA] hover:text-[#C9A46B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href={SALON_CONTACT.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-sm font-medium text-[#FAF9F6] hover:border-[#C9A46B] hover:text-[#C9A46B] transition-colors tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {SALON_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 border border-[#C9A46B]/40 px-4 py-2.5 text-sm font-medium text-[#C9A46B] hover:bg-[#C9A46B]/10 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={handleMobileBook}
              className="flex min-h-[44px] w-full items-center justify-center bg-[#C9A46B] px-5 py-3 text-sm font-semibold text-[#0E0D0C] hover:bg-[#B89157] transition-colors cursor-pointer"
            >
              Claim 20% Off &amp; Book
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
