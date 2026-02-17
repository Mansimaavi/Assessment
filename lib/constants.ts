export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Other',
] as const;

export const CURRENCY_SYMBOL = '₹';
export const CURRENCY_CODE = 'INR';
export const LOCALE = 'en-IN';

// Maximum age for idempotency keys (24 hours)
export const IDEMPOTENCY_KEY_MAX_AGE_MS = 24 * 60 * 60 * 1000;

// Validation constants
export const MAX_AMOUNT = 10000000; // 1 crore
export const MAX_DESCRIPTION_LENGTH = 500;
export const MAX_CATEGORY_LENGTH = 50;
