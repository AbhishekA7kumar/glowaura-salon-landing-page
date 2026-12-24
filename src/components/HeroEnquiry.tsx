import { type FormEvent, type RefObject, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  HERO_IMAGE,
  SALON_CONTACT,
  SERVICE_FORM_OPTIONS,
  TIME_SLOTS,
  buildWhatsAppLink,
} from '../data/salonData';
import {
  type EnquiryFormData,
  type EnquiryFormErrors,
  getTodayDateString,
  isPromoValid,
  validateEnquiryForm,
  validateField,
} from '../utils/validation';

interface HeroEnquiryProps {
  selectedService: string;
  formCardRef: RefObject<HTMLDivElement | null>;
  nameInputRef: RefObject<HTMLInputElement | null>;
  highlightTrigger: number;
}

interface SubmittedSummary {
  referenceId: string;
  data: EnquiryFormData;
  discountApplied: boolean;
}

const INITIAL_FORM = (service: string): EnquiryFormData => ({
  fullName: '',
  phone: '',
  email: '',
  service: service || 'Haircut',
  preferredDate: '',
  timeSlot: TIME_SLOTS[0],
  promoCode: SALON_CONTACT.offerCode,
  notes: '',
});

export default function HeroEnquiry({
  selectedService,
  formCardRef,
  nameInputRef,
  highlightTrigger,
}: HeroEnquiryProps) {
  const [formData, setFormData] = useState<EnquiryFormData>(() =>
    INITIAL_FORM(selectedService)
  );
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryFormData, boolean>>>({});
  const [isPulsing, setIsPulsing] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const minDate = getTodayDateString();
  const promoApplied = isPromoValid(formData.promoCode);

  useEffect(() => {
    if (selectedService) {
      setSubmitted(null);
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  }, [selectedService]);

  useEffect(() => {
    if (highlightTrigger > 0) {
      setIsPulsing(true);
      const timer = window.setTimeout(() => setIsPulsing(false), 950);
      return () => window.clearTimeout(timer);
    }
  }, [highlightTrigger]);

  const handleChange = (field: keyof EnquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const fieldError = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const handleBlur = (field: keyof EnquiryFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(formData);
    const allTouched: Partial<Record<keyof EnquiryFormData, boolean>> = {
      fullName: true,
      phone: true,
      email: true,
      service: true,
      preferredDate: true,
      timeSlot: true,
      promoCode: true,
      notes: true,
    };
    setTouched(allTouched);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0] as keyof EnquiryFormData;
      const el = document.getElementById(`enquiry-${firstErrorField}`);
      el?.focus();
      return;
    }

    const refNumber = `AV-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmitted({
      referenceId: refNumber,
      data: { ...formData },
      discountApplied: isPromoValid(formData.promoCode),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setTouched({});
    setFormData(INITIAL_FORM(selectedService));
  };

  const formatReadableDate = (isoDate: string): string => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getFieldClass = (field: keyof EnquiryFormData) => {
    const hasError = Boolean(touched[field] && errors[field]);
    return `w-full border bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/20'
        : 'border-[#D6D0C4] focus:border-[#0D2118] focus:ring-[#0D2118]/15'
    }`;
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0E0D0C] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Background salon visual with measured contrast scrim */}
      <div className="absolute inset-0">
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Interior of Atelier Velour unisex salon featuring walnut cabinetry and arched brass mirrors"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-65"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0E0D0C] via-[#17261E] to-[#0E0D0C]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0E0D0C]/95 via-[#0E0D0C]/78 to-[#0E0D0C]/58"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-transparent to-[#0E0D0C]/50"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Offer & Hero Message */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#C9A46B]">
              Unisex Hair, Skin &amp; Grooming Salon · Bandra West
            </p>

            <h1 className="mt-4 max-w-xl font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF9F6] [text-wrap:balance]">
              Sculpted Style.{' '}
              <span className="italic font-medium text-[#C9A46B]">20% Off</span>{' '}
              Your First Visit.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E7E3DA] sm:text-lg">
              Precision haircuts, restorative hair spas, botanical facials,
              custom hair colour, event makeup, and tailored grooming—crafted
              for both men and women in one calm studio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-white/15 py-4 text-sm text-[#E7E3DA]">
              <span>
                First-visit offer:{' '}
                <strong className="font-semibold text-[#C9A46B] tabular-nums">
                  {SALON_CONTACT.offerPercent}% OFF
                </strong>
              </span>
              <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                ·
              </span>
              <span>
                Use code:{' '}
                <strong className="font-semibold text-[#FAF9F6]">
                  {SALON_CONTACT.offerCode}
                </strong>
              </span>
              <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                ·
              </span>
              <span>Open 7 days a week</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-6 py-3 text-sm font-medium text-[#FAF9F6] transition-colors hover:border-[#C9A46B] hover:text-[#C9A46B] whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#packages"
                className="inline-flex min-h-[44px] items-center px-2 py-3 text-sm font-medium text-[#E7E3DA] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#C9A46B] hover:decoration-[#C9A46B] whitespace-nowrap"
              >
                View Packages &amp; Pricing
              </a>
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-5">
            <div
              id="booking-form"
              ref={formCardRef}
              className={`bg-[#FAF9F6] p-6 sm:p-8 shadow-2xl scroll-mt-24 transition-shadow ${
                isPulsing ? 'animate-form-focus ring-2 ring-[#C9A46B]' : ''
              }`}
            >
              {submitted ? (
                <div className="py-4 text-[#1C1917]" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-[#0D2118]">
                    <CheckCircle2 className="h-7 w-7 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-2xl font-semibold leading-tight">
                        Enquiry Received
                      </h2>
                      <p className="text-xs text-[#57534E] tabular-nums">
                        Reference ID: {submitted.referenceId}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                    Thank you, <strong>{submitted.data.fullName}</strong>. Our
                    front desk will confirm your appointment slot on{' '}
                    <strong className="tabular-nums">{submitted.data.phone}</strong>{' '}
                    within 15 minutes during salon hours.
                  </p>

                  <dl className="mt-5 divide-y divide-[#E5DFD3] border-y border-[#E5DFD3] text-sm">
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#57534E]">Service</dt>
                      <dd className="font-medium text-right text-[#1C1917]">
                        {submitted.data.service}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#57534E]">Preferred Date</dt>
                      <dd className="font-medium text-right text-[#1C1917] tabular-nums">
                        {formatReadableDate(submitted.data.preferredDate)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#57534E]">Time Slot</dt>
                      <dd className="font-medium text-right text-[#1C1917]">
                        {submitted.data.timeSlot}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#57534E]">Offer Status</dt>
                      <dd className="font-medium text-right text-[#15803D]">
                        {submitted.discountApplied
                          ? `20% Off (${SALON_CONTACT.offerCode})`
                          : 'Standard Rate'}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={buildWhatsAppLink(
                        `Hello Atelier Velour, I submitted enquiry ${submitted.referenceId} for ${submitted.data.service} on ${formatReadableDate(
                          submitted.data.preferredDate
                        )} (${submitted.data.timeSlot}). Name: ${submitted.data.fullName}.${
                          submitted.discountApplied ? ` Offer Code: ${SALON_CONTACT.offerCode}.` : ''
                        }`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0D2118] px-5 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#163628]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C9A46B]" aria-hidden="true" />
                      <span>Confirm Faster on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#D6D0C4] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#0D2118] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Another Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Appointment enquiry form">
                  <div className="border-b border-[#E5DFD3] pb-4">
                    <p className="text-xs font-medium text-[#8C6830]">
                      First-Visit Offer · Save 20%
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-semibold leading-tight text-[#0E0D0C]">
                      Book Your Visit
                    </h2>
                  </div>

                  <div className="mt-5 space-y-4">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-fullName"
                        className="mb-1 block text-xs font-semibold text-[#292524]"
                      >
                        Full Name <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="enquiry-fullName"
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        onBlur={() => handleBlur('fullName')}
                        placeholder="e.g. Ananya Deshmukh"
                        aria-invalid={Boolean(touched.fullName && errors.fullName)}
                        aria-describedby={
                          touched.fullName && errors.fullName ? 'error-fullName' : undefined
                        }
                        className={getFieldClass('fullName')}
                      />
                      {touched.fullName && errors.fullName && (
                        <p
                          id="error-fullName"
                          className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="mb-1 block text-xs font-semibold text-[#292524]"
                        >
                          Phone Number <span className="text-[#B91C1C]">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          onBlur={() => handleBlur('phone')}
                          placeholder="98204 11223"
                          aria-invalid={Boolean(touched.phone && errors.phone)}
                          aria-describedby={
                            touched.phone && errors.phone ? 'error-phone' : undefined
                          }
                          className={getFieldClass('phone')}
                        />
                        {touched.phone && errors.phone && (
                          <p
                            id="error-phone"
                            className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="mb-1 block text-xs font-semibold text-[#292524]"
                        >
                          Email Address <span className="text-[#B91C1C]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(touched.email && errors.email)}
                          aria-describedby={
                            touched.email && errors.email ? 'error-email' : undefined
                          }
                          className={getFieldClass('email')}
                        />
                        {touched.email && errors.email && (
                          <p
                            id="error-email"
                            className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="mb-1 block text-xs font-semibold text-[#292524]"
                      >
                        Service or Package <span className="text-[#B91C1C]">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        value={formData.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        onBlur={() => handleBlur('service')}
                        aria-invalid={Boolean(touched.service && errors.service)}
                        aria-describedby={
                          touched.service && errors.service ? 'error-service' : undefined
                        }
                        className={getFieldClass('service')}
                      >
                        {SERVICE_FORM_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {touched.service && errors.service && (
                        <p
                          id="error-service"
                          className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* Date & Time Slot */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-preferredDate"
                          className="mb-1 block text-xs font-semibold text-[#292524]"
                        >
                          Preferred Date <span className="text-[#B91C1C]">*</span>
                        </label>
                        <input
                          id="enquiry-preferredDate"
                          type="date"
                          min={minDate}
                          value={formData.preferredDate}
                          onChange={(e) => handleChange('preferredDate', e.target.value)}
                          onBlur={() => handleBlur('preferredDate')}
                          aria-invalid={Boolean(
                            touched.preferredDate && errors.preferredDate
                          )}
                          aria-describedby={
                            touched.preferredDate && errors.preferredDate
                              ? 'error-preferredDate'
                              : undefined
                          }
                          className={`${getFieldClass('preferredDate')} tabular-nums`}
                        />
                        {touched.preferredDate && errors.preferredDate && (
                          <p
                            id="error-preferredDate"
                            className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.preferredDate}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-timeSlot"
                          className="mb-1 block text-xs font-semibold text-[#292524]"
                        >
                          Preferred Time <span className="text-[#B91C1C]">*</span>
                        </label>
                        <select
                          id="enquiry-timeSlot"
                          value={formData.timeSlot}
                          onChange={(e) => handleChange('timeSlot', e.target.value)}
                          onBlur={() => handleBlur('timeSlot')}
                          aria-invalid={Boolean(touched.timeSlot && errors.timeSlot)}
                          className={getFieldClass('timeSlot')}
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Promo Code */}
                    <div>
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <label
                          htmlFor="enquiry-promoCode"
                          className="text-xs font-semibold text-[#292524]"
                        >
                          Offer Code
                        </label>
                        {promoApplied && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            20% discount applied
                          </span>
                        )}
                      </div>
                      <input
                        id="enquiry-promoCode"
                        type="text"
                        value={formData.promoCode}
                        onChange={(e) =>
                          handleChange('promoCode', e.target.value.toUpperCase())
                        }
                        onBlur={() => handleBlur('promoCode')}
                        placeholder={SALON_CONTACT.offerCode}
                        aria-invalid={Boolean(touched.promoCode && errors.promoCode)}
                        aria-describedby={
                          touched.promoCode && errors.promoCode ? 'error-promoCode' : undefined
                        }
                        className={getFieldClass('promoCode')}
                      />
                      {touched.promoCode && errors.promoCode && (
                        <p
                          id="error-promoCode"
                          className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.promoCode}</span>
                        </p>
                      )}
                    </div>

                    {/* Notes */}
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label
                          htmlFor="enquiry-notes"
                          className="text-xs font-semibold text-[#292524]"
                        >
                          Notes (Optional)
                        </label>
                        <span className="text-xs text-[#78716C] tabular-nums">
                          {formData.notes.length}/300
                        </span>
                      </div>
                      <textarea
                        id="enquiry-notes"
                        rows={2}
                        maxLength={300}
                        value={formData.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        onBlur={() => handleBlur('notes')}
                        placeholder="Hair length, stylist preference, or special requests..."
                        className={`${getFieldClass('notes')} resize-none`}
                      />
                      {touched.notes && errors.notes && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.notes}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#0D2118] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#163628] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <span>Claim 20% Off &amp; Request Booking</span>
                      <ArrowRight className="h-4 w-4 text-[#C9A46B]" aria-hidden="true" />
                    </button>

                    <p className="text-center text-xs text-[#57534E]">
                      No payment required now. Confirmation within 15 minutes.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
