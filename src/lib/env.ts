/** Public build-time settings. Document any new one in .env.example. */
const read = (value: string | undefined): string => (value ?? '').trim();

export const CONTACT_EMAIL = read(import.meta.env.PUBLIC_CONTACT_EMAIL);
export const FORM_ENDPOINT = read(import.meta.env.PUBLIC_FORM_ENDPOINT);
export const BOOKING_URL = read(import.meta.env.PUBLIC_BOOKING_URL);

/** `mailto:` link. Without a configured address it still opens a blank email. */
export function mailto(subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${CONTACT_EMAIL}${query}`;
}

export type BookingProvider = 'cal' | 'calendly' | 'other';

export function bookingProvider(link: string): BookingProvider {
  if (/(^|\/\/|\.)cal\.com\//i.test(link)) return 'cal';
  if (/(^|\/\/|\.)calendly\.com\//i.test(link)) return 'calendly';
  return 'other';
}
