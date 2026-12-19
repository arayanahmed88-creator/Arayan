import type { ProjectType } from '../data/siteData';
import { PROJECT_TYPES } from '../data/siteData';

export interface QuoteFormValues {
  fullName: string;
  phone: string;
  postcode: string;
  projectType: ProjectType | '';
  notes: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

export interface QuoteSubmissionSummary {
  reference: string;
  fullName: string;
  phone: string;
  postcode: string;
  projectType: ProjectType;
  notes: string;
  submittedAtLabel: string;
}

const UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;

export function normalizeUkPostcode(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (cleaned.length < 5) {
    return raw.trim().toUpperCase();
  }
  const inward = cleaned.slice(-3);
  const outward = cleaned.slice(0, -3);
  return `${outward} ${inward}`;
}

export function isValidUkPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  // Allow digits, spaces, hyphens, parentheses, and an optional leading +
  if (!/^\+?[\d\s\-()]+$/.test(trimmed)) {
    return false;
  }
  const digitsOnly = trimmed.replace(/\D/g, '');
  // UK numbers are typically 10-11 digits locally (07..., 01..., 02...) or 11-13 with +44
  return digitsOnly.length >= 10 && digitsOnly.length <= 13;
}

export function isValidUkPostcode(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  return UK_POSTCODE_REGEX.test(trimmed);
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!isValidUkPhone(values.phone)) {
    errors.phone = 'Enter a valid UK phone number (e.g. 07807 854 703).';
  }

  if (!values.postcode.trim()) {
    errors.postcode = 'Please enter the site postcode.';
  } else if (!isValidUkPostcode(values.postcode)) {
    errors.postcode = 'Enter a valid UK postcode (e.g. CR5 3QD).';
  }

  if (!values.projectType || !PROJECT_TYPES.includes(values.projectType as ProjectType)) {
    errors.projectType = 'Please select a project type.';
  }

  const trimmedNotes = values.notes.trim();
  if (!trimmedNotes) {
    errors.notes = 'Please share brief property or access details so we can quote accurately.';
  } else if (trimmedNotes.length < 8) {
    errors.notes = 'Please add a little more detail about the property or access.';
  }

  return errors;
}

export function createQuoteSummary(
  values: QuoteFormValues,
  now: Date = new Date()
): QuoteSubmissionSummary {
  const formattedPostcode = normalizeUkPostcode(values.postcode);
  const codePrefix = formattedPostcode.split(' ')[0]?.replace(/[^A-Z0-9]/g, '') || 'SUR';
  const timeStampFragment = String(now.getTime()).slice(-4);
  const reference = `CFS-${codePrefix}-${timeStampFragment}`;

  const submittedAtLabel = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    reference,
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    postcode: formattedPostcode,
    projectType: values.projectType as ProjectType,
    notes: values.notes.trim(),
    submittedAtLabel,
  };
}
