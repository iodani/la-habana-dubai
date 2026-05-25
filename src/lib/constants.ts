// ============================================
// La Habana Dubai — Constantes globales
// Actualizar valores en .env.local para producción
// ============================================

// Contacto — WhatsApp
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+971000000000";

export const WHATSAPP_MESSAGE_ORDER =
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ??
  "Hello! I'd like to place an order.";

export const WHATSAPP_MESSAGE_EVENT =
  "Hello! I'd like to inquire about event catering.";

// Genera el link directo a WhatsApp con mensaje pre-escrito
export function getWhatsAppUrl(message: string = WHATSAPP_MESSAGE_ORDER) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, ""); // solo dígitos
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Redes sociales
export const SOCIAL_LINKS = {
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/lahabanadubai",
  facebook:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://facebook.com/lahabanadubai",
  tiktok:
    process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://tiktok.com/@lahabanadubai",
} as const;

// Navegación principal
export const NAV_LINKS = [
  { key: "home", href: "#home" },
  { key: "menu", href: "#menu" },
  { key: "foods", href: "#foods" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
] as const;

// Locales soportados
export const LOCALES = ["en", "es", "ar"] as const;
export const DEFAULT_LOCALE = "en" as const;

export type Locale = (typeof LOCALES)[number];
