import { siteConfig } from "../data/siteConfig";

/**
 * Ziyaretçinin hizmet ve ilçe seçimine göre doğrudan WhatsApp mesaj bağlantısı üretir.
 * JavaScript kapalı olsa bile href üzerinden %100 çalışır.
 */
export function buildWhatsAppUrl(options?: {
  service?: string;
  district?: string;
  source?: string;
  customMessage?: string;
}): string {
  if (options?.customMessage) {
    return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(options.customMessage)}`;
  }

  const service = options?.service || "Mutfak & Banyo Tadilatı";
  const district = options?.district ? `${options.district} bölgesinde` : "İzmir genelinde";
  const source = options?.source ? ` (${options.source} sayfasından)` : "";

  const text = `Merhaba, ${district} ${service} hizmetiniz hakkında bilgi ve randevu almak istiyorum.${source}`;

  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

/**
 * Telefon arama bağlantısı üretir
 */
export function buildTelUrl(): string {
  return `tel:+${siteConfig.phoneRaw}`;
}