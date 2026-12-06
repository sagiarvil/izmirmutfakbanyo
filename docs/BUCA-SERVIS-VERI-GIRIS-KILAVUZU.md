# Buca Mutfak, Banyo & Mobilya Servisi — Veri Giriş ve Yayın Kılavuzu

Bu kılavuz, tek hat (`0532 426 17 88`) altyapısı kurulan `yesilaymutfak.com` projesinde **gerçek birim maliyetler**, **keşif ücreti politikası** ve **showroom hazır ürün listesi** geldikten sonra verilerin tek noktadan nasıl doldurulacağını açıklar.

## 1. Tek Numara Yapılandırması (Aktif)

Arama (`tel:+905324261788`) ve WhatsApp fotoğraf hattı (`https://wa.me/905324261788`) tek kaynak olarak şu dosyalarda eşitlenmiştir:
- `seo.config.json` (`telephoneE164: "+905324261788"`)
- `src/data/siteConfig.ts` (`phoneRaw`, `phoneE164`, `phoneFormatted`, `whatsappUrl`)
- `src/data/bucaServisTarife.json` (`contact`)

## 2. Gerçek Birim Maliyetler ve 10 İş Listesi (`src/data/bucaServisTarife.json`)

Cem Bey'in vereceği gerçek rakamları `src/data/bucaServisTarife.json` içinde doldurun:

1. `pricingSettings` bloğunda:
   - `"status": "published"` yapın (varsayılan `"pending_approval"` yerine geçer).
   - `"serviceCallFeeTL"`: Buca içi servis / yol açılış bedelini sayı olarak yazın (örn. `450`).
   - `"hourlyLaborRateTL"`: Ustanın 1 saatlik işçilik ücretini sayı olarak yazın (örn. `1000`).
   - `"minimumVisitTotalTL"`: Ekibin en düşük çıkış tutarını yazın (örn. `1500`).
   - `"extraItemDiscountPct"`: Aynı ziyarette eklenen ikinci iş indirim oranını yazın (örn. `30`).
   - `"outsideBucaTravelNote"`: Buca dışı komşu ilçeler (Gaziemir, Bornova, Karabağlar vb.) için yol farkı kuralını güncelleyin.
2. `jobs` dizisindeki 10 kalemin (`BJC-01` – `BJC-10`) her biri için:
   - İsterseniz parça maliyeti aralığı (`partCostMinTL`, `partCostMaxTL`) girin — sistem `yol + işçilik + parça` aralığını otomatik hesaplar.
   - Ya da telefonda sabit paket fiyatı verilecek kalemlerde doğrudan `"fixedPackagePriceTL": 1850` yazın — sabit paket fiyatı formülün önüne geçer.

## 3. Keşif Ücreti Politikası (`src/data/bucaServisTarife.json` → `discoveryPolicy`)

`discoveryPolicy` alanını onaylanan kurala göre güncelleyin:
- Keşif ücretsiz olacaksa `"status": "free"` yapın.
- Özel ölçü için ücret alınıp siparişte düşülecekse `"status": "credited_on_order"`, `"customMeasureFeeTL": 500`, `"deductedFromOrderOnApproval": true` yapın.
- `smallRepairTriageRule`, `customMeasureRule` ve `showroomInstallRule` metinlerini son karara göre netleştirin.

## 4. Showroom Hazır Ürün Listesi (`src/data/showroomHazirUrunler.json`)

Gaziler Showroom'daki montaj dahil satılacak hazır ürünleri `items` dizisine ekleyin ve `"status": "published"` yapın. Her ürün nesnesi:
- `code`: Stok/teşhir kodu (örn. `"SHW-MUT-180"`)
- `title`: Ürün adı
- `category`: `"Hazır Mutfak"` | `"Hazır Banyo"` | `"Hazır Mobilya"`
- `dimensionsText`: Ölçü (örn. `"180 × 60 cm"`)
- `materialSpec`: Gövde ve donanım özelliği
- `productPriceTL`: Ürün fiyatı (TL, sayı)
- `installPriceTL`: Montaj bedeli (TL, sayı — pakete dahilse `0`)
- `totalWithInstallTL`: Montaj dahil toplam fiyat (TL, sayı)
- `deliveryDays`: Teslim & montaj süresi (örn. `"2–3 iş günü"`)
- `image`: `/media/real/...` altında `.webp` görsel yolu

Bu veri eklendiğinde hem `/buca-mutfak-banyo-mobilya-servisi/` hem de `/hazir-mutfak-modelleri-izmir/` sayfalarında showroom kartları otomatik olarak yayınlanır.

## 5. Veri Güncellemesi Sonrası Zorunlu Derleme & Denetim

```bash
npm run build
python3 seo_enforcer.py --build-ai-pack ./dist
python3 seo_enforcer.py --audit ./dist https://yesilaymutfak.com
python3 verify_seo.py
node --test tests/buca-servis-pricing.test.mjs tests/lead.test.mjs tests/worker-api.test.mjs tests/dist-acceptance.test.mjs
```
