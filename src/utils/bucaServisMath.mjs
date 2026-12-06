/**
 * Buca Servis ve Showroom Hazır Ürün Fiyat Hesaplama Çekirdeği (Saf JS Modülü).
 * Hem Astro SSR/TypeScript katmanı hem de Node testleri tarafından ortak kullanılır.
 */

export function formatTry(amount) {
  return `${Math.round(amount).toLocaleString('tr-TR')} ₺`;
}

export function calculateJobPriceDisplay(job, settings) {
  if (typeof job.fixedPackagePriceTL === 'number' && job.fixedPackagePriceTL > 0) {
    return {
      isPriced: true,
      label: formatTry(job.fixedPackagePriceTL),
      breakdownNote: 'Sabit net telefon paketi (yol + işçilik dahil)'
    };
  }

  const hasUnitRates =
    settings &&
    settings.status === 'published' &&
    typeof settings.serviceCallFeeTL === 'number' &&
    typeof settings.hourlyLaborRateTL === 'number';

  if (!hasUnitRates) {
    return {
      isPriced: false,
      label: (settings && settings.pendingPriceLabel) || 'Fotoğraf Sonrası Net Fiyat',
      breakdownNote: `Ort. ${job.durationMinutesMin}–${job.durationMinutesMax} dk · ${job.partsSummary}`
    };
  }

  const travel = settings.serviceCallFeeTL;
  const labor = (job.laborMinutesAvg / 60) * settings.hourlyLaborRateTL;
  const partMin = typeof job.partCostMinTL === 'number' ? job.partCostMinTL : 0;
  const partMax = typeof job.partCostMaxTL === 'number' ? job.partCostMaxTL : partMin;
  const floor = typeof settings.minimumVisitTotalTL === 'number' ? settings.minimumVisitTotalTL : 0;

  const totalMin = Math.max(floor, travel + labor + partMin);
  const totalMax = Math.max(totalMin, travel + labor + partMax);

  const label =
    Math.round(totalMin) === Math.round(totalMax)
      ? formatTry(totalMin)
      : `${formatTry(totalMin)} – ${formatTry(totalMax)}`;

  return {
    isPriced: true,
    label,
    breakdownNote: `Yol (${formatTry(travel)}) + İşçilik (${Math.round(job.laborMinutesAvg)} dk) + Parça`
  };
}

export function formatDiscoveryFeeLabel(policy) {
  if (policy && policy.status === 'free') {
    return 'Buca içi yerinde keşif ve lazer ölçüm ücretsizdir.';
  }
  if (policy && typeof policy.customMeasureFeeTL === 'number' && policy.customMeasureFeeTL > 0) {
    const deduction = policy.deductedFromOrderOnApproval
      ? ' (Sipariş onayında avans/toplam tutardan düşülür)'
      : '';
    return `Özel ölçü keşif bedeli: ${formatTry(policy.customMeasureFeeTL)}${deduction}`;
  }
  return 'Keşif ücreti ve siparişten düşme politikası onay listesi girildiğinde burada yayınlanır.';
}

export function calculateShowroomTotalDisplay(item) {
  if (typeof item.totalWithInstallTL === 'number' && item.totalWithInstallTL > 0) {
    return {
      isPriced: true,
      label: formatTry(item.totalWithInstallTL),
      installNote: 'Showroom ürün + montaj dahil toplam'
    };
  }
  if (typeof item.productPriceTL === 'number' && item.productPriceTL > 0) {
    const install = typeof item.installPriceTL === 'number' && item.installPriceTL >= 0 ? item.installPriceTL : 0;
    return {
      isPriced: true,
      label: formatTry(item.productPriceTL + install),
      installNote:
        install > 0
          ? `Ürün (${formatTry(item.productPriceTL)}) + Montaj (${formatTry(install)})`
          : `Ürün bedeli (${formatTry(item.productPriceTL)}) · Montaj kapsamı için sorun`
    };
  }
  return {
    isPriced: false,
    label: 'Showroom Stok & Montajlı Fiyat Sorun',
    installNote: 'Montaj dahil paket bedeli stok onayından sonra listelenir'
  };
}

export function buildBucaServisWhatsAppUrlFromBase(whatsappBaseUrl, options = {}) {
  const job = options.jobTitle || 'Mutfak / Banyo / Mobilya Servisi';
  const neighborhood = options.neighborhood || 'İzmir';
  const channel = options.channelLabel ? ` (${options.channelLabel})` : '';
  const extra = options.note ? ` Not: ${options.note}` : '';

  const message =
    `Merhaba Yeşilay Mutfak, ${neighborhood} bölgesinden yazıyorum. ` +
    `İhtiyacım: ${job}${channel}.${extra} ` +
    `Fotoğrafı ekliyorum; kapsam ve fiyat bilgisi rica ederim.`;

  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
