/**
 * Global configuration and externally injected variables.
 * Unfilled prompt variables remain exported as single constants here.
 */

export const WHATSAPP_NUMBER = "551151969134";

export const WHATSAPP_MESSAGES = {
  pt: "Olá! Quero o diagnóstico gratuito.",
  en: "Hi! I'd like a free website audit.",
};

export const WHATSAPP_MESSAGE = WHATSAPP_MESSAGES.pt;

export const INSTAGRAM_URL = "https://www.instagram.com/sobraldigital.com.br/";

/**
 * Builds the canonical WhatsApp click-to-chat URL.
 * Every WhatsApp link across the application MUST use this helper.
 *
 * @param {string} [customMessage] Optional custom message override
 * @param {'pt'|'en'} [idioma='pt'] Active locale used when customMessage is omitted
 * @returns {string} Formatted https://wa.me/ URL
 */
export function buildWhatsAppUrl(customMessage, idioma = "pt") {
  const sanitizedNumber = String(WHATSAPP_NUMBER).replace(/\D/g, "");
  const phoneSegment =
    sanitizedNumber.length > 0 ? sanitizedNumber : WHATSAPP_NUMBER;
  const fallbackMessage = WHATSAPP_MESSAGES[idioma] ?? WHATSAPP_MESSAGES.pt;
  const textToEncode =
    typeof customMessage === "string" && customMessage.trim().length > 0
      ? customMessage
      : fallbackMessage;

  return `https://wa.me/${phoneSegment}?text=${encodeURIComponent(textToEncode)}`;
}
