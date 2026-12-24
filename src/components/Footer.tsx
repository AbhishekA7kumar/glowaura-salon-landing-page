import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_CONTACT, buildWhatsAppLink } from '../data/salonData';

export default function Footer() {
  return (
    <footer className="bg-[#0E0D0C] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="font-serif text-3xl font-semibold tracking-tight text-[#FAF9F6]"
            >
              {SALON_CONTACT.brandName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8B2A7]">
              A modern unisex salon dedicated to precision haircuts, restorative
              hair spas, facials, colour artistry, makeup, and tailored grooming.
            </p>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2.5 bg-[#C9A46B] px-5 py-2.5 text-sm font-semibold text-[#0E0D0C] transition-colors hover:bg-[#B89157] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#C9A46B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6D1C8]">
              <li>
                <a href="#services" className="hover:text-[#C9A46B] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#C9A46B] transition-colors">
                  Experience &amp; Videos
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#C9A46B] transition-colors">
                  Packages &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#C9A46B] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C9A46B] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-5">
            <h3 className="text-xs font-semibold tracking-wider text-[#C9A46B]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#D6D1C8]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A46B]" aria-hidden="true" />
                <span>
                  {SALON_CONTACT.addressLine1}, {SALON_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A46B]" aria-hidden="true" />
                <a
                  href={SALON_CONTACT.phoneHref}
                  className="hover:text-[#C9A46B] transition-colors tabular-nums"
                >
                  {SALON_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A46B]" aria-hidden="true" />
                <a
                  href={`mailto:${SALON_CONTACT.email}`}
                  className="hover:text-[#C9A46B] transition-colors"
                >
                  {SALON_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A46B]" aria-hidden="true" />
                <div>
                  <p>{SALON_CONTACT.hoursPrimary}</p>
                  <p className="text-[#A59F95]">{SALON_CONTACT.hoursSecondary}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-[#9C968C] sm:flex-row">
          <p>© {new Date().getFullYear()} {SALON_CONTACT.brandName}. All rights reserved.</p>
          <p>First-visit code: {SALON_CONTACT.offerCode} ({SALON_CONTACT.offerPercent}% Off)</p>
        </div>
      </div>
    </footer>
  );
}
