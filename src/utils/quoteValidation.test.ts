import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createQuoteSummary,
  isValidUkPhone,
  isValidUkPostcode,
  normalizeUkPostcode,
  validateQuoteForm,
  type QuoteFormValues,
} from './quoteValidation';

test('normalizeUkPostcode formats lowercase and unspaced UK postcodes cleanly', () => {
  assert.equal(normalizeUkPostcode('cr53qd'), 'CR5 3QD');
  assert.equal(normalizeUkPostcode('  sm7  2ab '), 'SM7 2AB');
  assert.equal(normalizeUkPostcode('CR8 2HP'), 'CR8 2HP');
});

test('isValidUkPostcode validates standard Surrey and London UK postcodes', () => {
  assert.equal(isValidUkPostcode('CR5 3QD'), true);
  assert.equal(isValidUkPostcode('cr53qd'), true);
  assert.equal(isValidUkPostcode('RH1 1AA'), true);
  assert.equal(isValidUkPostcode('SW1A 1AA'), true);
  assert.equal(isValidUkPostcode('12345'), false);
  assert.equal(isValidUkPostcode('CR5'), false);
  assert.equal(isValidUkPostcode(''), false);
});

test('isValidUkPhone accepts valid UK mobile and landline formats and rejects invalid input', () => {
  assert.equal(isValidUkPhone('07807 854 703'), true);
  assert.equal(isValidUkPhone('+44 7807 854703'), true);
  assert.equal(isValidUkPhone('020 8660 1234'), true);
  assert.equal(isValidUkPhone('12345'), false);
  assert.equal(isValidUkPhone('not-a-phone'), false);
  assert.equal(isValidUkPhone(''), false);
});

test('validateQuoteForm returns errors for every empty required field', () => {
  const empty: QuoteFormValues = {
    fullName: '',
    phone: '',
    postcode: '',
    projectType: '',
    notes: '',
  };
  const errors = validateQuoteForm(empty);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.postcode);
  assert.ok(errors.projectType);
  assert.ok(errors.notes);
});

test('validateQuoteForm passes with clean valid Surrey scaffolding enquiry', () => {
  const valid: QuoteFormValues = {
    fullName: 'Sarah Jenkins',
    phone: '07807 854 703',
    postcode: 'cr5 3qd',
    projectType: 'Domestic',
    notes: 'Mid-terrace house with glass conservatory at rear needing gutter access for 2 weeks.',
  };
  const errors = validateQuoteForm(valid);
  assert.deepEqual(errors, {});
});

test('createQuoteSummary produces normalized postcode and deterministic reference prefix', () => {
  const fixedDate = new Date('2026-12-19T09:30:45.123Z');
  const summary = createQuoteSummary(
    {
      fullName: '  David Miller  ',
      phone: '07700 900123',
      postcode: 'cr53qd',
      projectType: 'Temporary Roof',
      notes: 'Full roof replacement on detached home, driveway available for loading.',
    },
    fixedDate
  );

  assert.equal(summary.fullName, 'David Miller');
  assert.equal(summary.postcode, 'CR5 3QD');
  assert.equal(summary.projectType, 'Temporary Roof');
  assert.match(summary.reference, /^CFS-CR5-\d{4}$/);
});
