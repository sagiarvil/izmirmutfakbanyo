import rawServisData from '../data/bucaServisTarife.json';
import rawShowroomData from '../data/showroomHazirUrunler.json';
import {
  formatTry as formatTryCore,
  calculateJobPriceDisplay as calculateJobPriceDisplayCore,
  formatDiscoveryFeeLabel as formatDiscoveryFeeLabelCore,
  calculateShowroomTotalDisplay as calculateShowroomTotalDisplayCore,
  buildBucaServisWhatsAppUrlFromBase,
} from './bucaServisMath.mjs';

export type ServiceChannelId = 'yerinde_tamir' | 'ozel_olcu_atolye' | 'showroom_hazir_montaj';
export type ServiceCategoryId = 'mutfak' | 'banyo' | 'mobilya' | 'yenileme';

export interface PricingSettings {
  readonly status: 'pending_approval' | 'published';
  readonly currency: string;
  readonly pendingPriceLabel: string;
  readonly serviceCallFeeTL: number | null;
  readonly hourlyLaborRateTL: number | null;
  readonly minimumVisitTotalTL: number | null;
  readonly extraItemDiscountPct: number | null;
  readonly outsideBucaTravelNote: string;
}

export interface DiscoveryPolicy {
  readonly status: 'pending_approval' | 'free' | 'credited_on_order' | 'tiered';
  readonly policyTitle: string;
  readonly smallRepairTriageRule: string;
  readonly customMeasureFeeTL: number | null;
  readonly deductedFromOrderOnApproval: boolean;
  readonly customMeasureRule: string;
  readonly showroomInstallRule: string;
  readonly policyUpdateNote: string;
}

export interface ServiceChannel {
  readonly id: ServiceChannelId;
  readonly badge: string;
  readonly title: string;
  readonly summary: string;
  readonly paymentRule: string;
}

export interface BucaServisJob {
  readonly id: string;
  readonly order: number;
  readonly title: string;
  readonly category: ServiceCategoryId;
  readonly channel: ServiceChannelId;
  readonly channelLabel: string;
  readonly durationMinutesMin: number;
  readonly durationMinutesMax: number;
  readonly laborMinutesAvg: number;
  readonly partsSummary: string;
  readonly partCostMinTL: number | null;
  readonly partCostMaxTL: number | null;
  readonly fixedPackagePriceTL: number | null;
  readonly scopeSummary: string;
  readonly photoInstruction: string;
}

export interface BucaServisConfig {
  readonly schemaVersion: string;
  readonly district: string;
  readonly city: string;
  readonly contact: {
    readonly singlePhoneFormatted: string;
    readonly singlePhoneE164: string;
    readonly singlePhoneRaw: string;
    readonly whatsappUrl: string;
    readonly workingHours: string;
    readonly showroomAddress: string;
    readonly workshopLocation: string;
  };
  readonly pricingSettings: PricingSettings;
  readonly discoveryPolicy: DiscoveryPolicy;
  readonly channels: readonly ServiceChannel[];
  readonly neighborhoods: readonly string[];
  readonly jobs: readonly BucaServisJob[];
}

export interface ShowroomReadyProduct {
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly dimensionsText: string;
  readonly materialSpec: string;
  readonly productPriceTL: number | null;
  readonly installPriceTL: number | null;
  readonly totalWithInstallTL: number | null;
  readonly deliveryDays: string;
  readonly image?: string;
  readonly stockNote?: string;
}

export interface ShowroomStandardModule {
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly dimensionsText: string;
  readonly materialSpec: string;
  readonly deliveryDays: string;
  readonly href: string;
}

export interface ShowroomReadyCatalog {
  readonly schemaVersion: string;
  readonly status: 'pending_catalog' | 'published';
  readonly showroomName: string;
  readonly showroomAddress: string;
  readonly installationPolicy: string;
  readonly standardDeliveryDays: string;
  readonly pendingNotice: string;
  readonly standardModules: readonly ShowroomStandardModule[];
  readonly items: readonly ShowroomReadyProduct[];
}

export interface PriceDisplayResult {
  readonly isPriced: boolean;
  readonly label: string;
  readonly breakdownNote: string;
}

export const bucaServisConfig = rawServisData as unknown as BucaServisConfig;
export const showroomHazirCatalog = rawShowroomData as unknown as ShowroomReadyCatalog;

/** Sayıyı Türkçe TL formatında biçimlendirir. */
export function formatTry(amount: number): string {
  return formatTryCore(amount);
}

/** Birim maliyet ve sabit paket ayarlarına göre bir işin şeffaf fiyat metnini üretir. */
export function calculateJobPriceDisplay(
  job: BucaServisJob,
  settings: PricingSettings = bucaServisConfig.pricingSettings
): PriceDisplayResult {
  return calculateJobPriceDisplayCore(job, settings);
}

/** Keşif ücreti politikası için insanca okunur özet etiketi döndürür. */
export function formatDiscoveryFeeLabel(
  policy: DiscoveryPolicy = bucaServisConfig.discoveryPolicy
): string {
  return formatDiscoveryFeeLabelCore(policy);
}

/** Showroom hazır ürün + montaj toplam fiyat bilgisini biçimlendirir. */
export function calculateShowroomTotalDisplay(item: ShowroomReadyProduct): {
  readonly isPriced: boolean;
  readonly label: string;
  readonly installNote: string;
} {
  return calculateShowroomTotalDisplayCore(item);
}

/** Buca Servis WhatsApp fotoğraf triyajı için tek hat (0532 426 17 88) bağlantısı üretir. */
export function buildBucaServisWhatsAppUrl(options?: {
  jobTitle?: string;
  neighborhood?: string;
  channelLabel?: string;
  note?: string;
}): string {
  return buildBucaServisWhatsAppUrlFromBase(bucaServisConfig.contact.whatsappUrl, options);
}
