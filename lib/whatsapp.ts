export const WHATSAPP_NUMBER = "919403892697";

/**
 * Builds a WhatsApp click-to-chat URL with a pre-filled, URL-encoded message.
 */
export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
