const WHATSAPP_MESSAGE = `Hello 4D MEDIA,
I found your portfolio website and would like to get a professional design.

My Name: 
My Requirement: `;

export function openWhatsApp(number?: string | null) {
  const cleaned = (number || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(WHATSAPP_MESSAGE);
  const url = cleaned
    ? `https://wa.me/${cleaned}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
