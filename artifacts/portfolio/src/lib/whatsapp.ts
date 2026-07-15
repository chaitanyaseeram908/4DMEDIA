export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleaned = phoneNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (!cleaned) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${cleaned}?text=${encoded}`;
}

export const DEFAULT_WHATSAPP_MESSAGE = `Hello 4D MEDIA,
I would like to order a Thumbnail Design.

Name:
Phone:
Requirement:`;

export function openWhatsApp(phoneNumber: string, customMessage?: string) {
  const message = customMessage || DEFAULT_WHATSAPP_MESSAGE;
  const url = buildWhatsAppUrl(phoneNumber, message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
