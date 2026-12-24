import { SALON_CONTACT } from '../data/salonData';

export interface EnquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  timeSlot: string;
  promoCode: string;
  notes: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormData, string>>;

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isPromoValid(code: string): boolean {
  return code.trim().toUpperCase() === SALON_CONTACT.offerCode;
}

export function validateField(
  field: keyof EnquiryFormData,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'fullName': {
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      if (trimmed.length > 60) return 'Name must be 60 characters or fewer.';
      if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
        return 'Name should contain letters and spaces only.';
      }
      return undefined;
    }

    case 'phone': {
      if (!trimmed) return 'Please enter your phone number.';
      if (!/^[+\d\s()-]+$/.test(trimmed)) {
        return 'Phone number can only contain digits, +, spaces, or dashes.';
      }
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 13) {
        return 'Enter a valid 10-digit phone number.';
      }
      if (/^(\d)\1{9,}$/.test(digitsOnly)) {
        return 'Please enter a valid reachable phone number.';
      }
      return undefined;
    }

    case 'email': {
      if (!trimmed) return 'Please enter your email address.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(trimmed)) {
        return 'Enter a valid email address (e.g. name@example.com).';
      }
      return undefined;
    }

    case 'service': {
      if (!trimmed) return 'Please choose a service or package.';
      return undefined;
    }

    case 'preferredDate': {
      if (!trimmed) return 'Please select your preferred date.';
      const today = getTodayDateString();
      if (trimmed < today) {
        return 'Preferred date cannot be in the past.';
      }
      return undefined;
    }

    case 'timeSlot': {
      if (!trimmed) return 'Please choose a preferred time slot.';
      return undefined;
    }

    case 'promoCode': {
      if (trimmed && !isPromoValid(trimmed)) {
        return `Invalid code. Use ${SALON_CONTACT.offerCode} for 20% off.`;
      }
      return undefined;
    }

    case 'notes': {
      if (value.length > 300) {
        return 'Notes must be 300 characters or fewer.';
      }
      return undefined;
    }

    default:
      return undefined;
  }
}

export function validateEnquiryForm(data: EnquiryFormData): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};
  (Object.keys(data) as Array<keyof EnquiryFormData>).forEach((field) => {
    const error = validateField(field, data[field]);
    if (error) {
      errors[field] = error;
    }
  });
  return errors;
}
