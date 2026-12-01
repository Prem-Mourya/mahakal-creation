import { BRAND } from '../data/creations';

/**
 * Builds a pre-filled WhatsApp enquiry URL for Mahakal Creations.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/91${BRAND.phone}?text=${encoded}`;
}
