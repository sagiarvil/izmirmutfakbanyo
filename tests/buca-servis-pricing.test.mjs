import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateJobPriceDisplay,
  formatDiscoveryFeeLabel,
  calculateShowroomTotalDisplay,
  buildBucaServisWhatsAppUrlFromBase,
} from '../src/utils/bucaServisMath.mjs';

const rootDir = process.cwd();
const servisConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/bucaServisTarife.json'), 'utf-8'));
const showroomCatalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/showroomHazirUrunler.json'), 'utf-8'));

test('Tek numara yapılandırması 0532 426 17 88 olarak kilitli', () => {
  assert.equal(servisConfig.contact.singlePhoneFormatted, '0532 426 17 88');
  assert.equal(servisConfig.contact.singlePhoneE164, '+905324261788');
  assert.equal(servisConfig.contact.whatsappUrl, 'https://wa.me/905324261788');
});

test('Buca servis verisinde 10 iş eksiksiz ve onay öncesi fiyat uydurması yok', () => {
  assert.equal(servisConfig.jobs.length, 10);
  assert.equal(servisConfig.pricingSettings.status, 'pending_approval');
  for (const job of servisConfig.jobs) {
    assert.ok(job.durationMinutesMin > 0 && job.durationMinutesMax >= job.durationMinutesMin);
    assert.ok(job.photoInstruction.length > 15);
    const out = calculateJobPriceDisplay(job, servisConfig.pricingSettings);
    assert.equal(out.isPriced, false);
    assert.equal(out.label, 'Fotoğraf Sonrası Net Fiyat');
  }
});

test('Gerçek birim maliyetler girildiğinde formül ve minimum çıkış tabanı doğru hesaplanır', () => {
  const sampleJob = {
    ...servisConfig.jobs[0],
    laborMinutesAvg: 60,
    partCostMinTL: 250,
    partCostMaxTL: 550,
  };
  const publishedSettings = {
    ...servisConfig.pricingSettings,
    status: 'published',
    serviceCallFeeTL: 450,
    hourlyLaborRateTL: 1000,
    minimumVisitTotalTL: 1500,
  };
  const res = calculateJobPriceDisplay(sampleJob, publishedSettings);
  assert.equal(res.isPriced, true);
  assert.equal(res.label, '1.700 ₺ – 2.000 ₺');

  // Minimum çıkış eşiği altında kalan iş taban ücrete yuvarlanmalı
  const smallJob = {
    ...servisConfig.jobs[0],
    laborMinutesAvg: 15,
    partCostMinTL: 0,
    partCostMaxTL: 0,
  };
  const floored = calculateJobPriceDisplay(smallJob, publishedSettings);
  assert.equal(floored.label, '1.500 ₺');
});

test('Sabit net paket fiyatı birim formülünün önüne geçer', () => {
  const fixedJob = {
    ...servisConfig.jobs[0],
    fixedPackagePriceTL: 1850,
  };
  const res = calculateJobPriceDisplay(fixedJob, servisConfig.pricingSettings);
  assert.equal(res.isPriced, true);
  assert.equal(res.label, '1.850 ₺');
});

test('Keşif ücreti politikası onay modlarını doğru biçimlendirir', () => {
  assert.ok(formatDiscoveryFeeLabel(servisConfig.discoveryPolicy).includes('onay listesi'));
  assert.equal(
    formatDiscoveryFeeLabel({ status: 'free' }),
    'Buca içi yerinde keşif ve lazer ölçüm ücretsizdir.'
  );
  assert.ok(
    formatDiscoveryFeeLabel({
      status: 'credited_on_order',
      customMeasureFeeTL: 500,
      deductedFromOrderOnApproval: true,
    }).includes('500 ₺')
  );
});

test('Showroom hazır ürün kataloğu ve WhatsApp link üretici doğru çalışır', () => {
  assert.ok(Array.isArray(showroomCatalog.standardModules) && showroomCatalog.standardModules.length >= 3);
  assert.deepEqual(showroomCatalog.items, []);

  const pricedItem = calculateShowroomTotalDisplay({
    code: 'SHW-01',
    title: '80 cm Hilton Banyo Dolabı',
    category: 'Banyo',
    dimensionsText: '80x45 cm',
    materialSpec: 'Marin MDF',
    productPriceTL: 8500,
    installPriceTL: 1500,
    totalWithInstallTL: null,
    deliveryDays: '3 gün',
  });
  assert.equal(pricedItem.isPriced, true);
  assert.equal(pricedItem.label, '10.000 ₺');

  const waUrl = buildBucaServisWhatsAppUrlFromBase(servisConfig.contact.whatsappUrl, {
    jobTitle: 'Menteşe Tamiri',
    neighborhood: 'Şirinyer',
  });
  assert.ok(waUrl.startsWith('https://wa.me/905324261788?text='));
  assert.ok(decodeURIComponent(waUrl).includes('Şirinyer'));
});
