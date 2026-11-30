(() => {
  'use strict';

  const WHATSAPP_NUMBER = '905324261788';
  const PAGE_BASE_URL = 'https://yesilaymutfak.com/kahve-kosesi-modelleri/';

  const dataScript = document.getElementById('kk-products-data');
  const backdrop = document.getElementById('kk-configurator-backdrop');
  const dialog = document.getElementById('kk-configurator-dialog');
  if (!dataScript || !backdrop || !dialog) return;

  let productsList = [];
  try {
    productsList = JSON.parse(dataScript.textContent || '[]');
  } catch {
    return;
  }

  const productsById = new Map();
  productsList.forEach((p) => {
    if (p && p.id) productsById.set(p.id, p);
  });

  // İzole ürün bazlı seçim belleği (bir üründeki seçim asla diğerine taşınmaz)
  const stateByProductId = new Map();

  let activeProductId = null;
  let lastTriggerEl = null;

  // DOM referansları
  const thumbEl = document.getElementById('kk-modal-thumb');
  const codeEl = document.getElementById('kk-modal-code');
  const catEl = document.getElementById('kk-modal-category');
  const titleEl = document.getElementById('kk-modal-title');
  const refWEl = document.getElementById('kk-ref-width');
  const refHEl = document.getElementById('kk-ref-height');
  const refDEl = document.getElementById('kk-ref-depth');
  const archNoteEl = document.getElementById('kk-modal-arch-note');
  const closeBtn = document.getElementById('kk-modal-close');
  const applyCloseBtn = document.getElementById('kk-modal-apply-close');
  const waBtn = document.getElementById('kk-modal-whatsapp');
  const previewEl = document.getElementById('kk-modal-preview');
  const errorBannerEl = document.getElementById('kk-custom-error-banner');

  const modeTabs = Array.from(dialog.querySelectorAll('[data-kk-mode]'));
  const panels = {
    preset: document.getElementById('kk-panel-preset'),
    custom: document.getElementById('kk-panel-custom'),
    unknown: document.getElementById('kk-panel-unknown')
  };

  const chipContainers = {
    width: document.getElementById('kk-chips-width'),
    height: document.getElementById('kk-chips-height'),
    depth: document.getElementById('kk-chips-depth')
  };

  const selectedLabels = {
    width: document.getElementById('kk-selected-width'),
    height: document.getElementById('kk-selected-height'),
    depth: document.getElementById('kk-selected-depth')
  };

  const customInputs = {
    width: document.getElementById('kk-custom-width'),
    height: document.getElementById('kk-custom-height'),
    depth: document.getElementById('kk-custom-depth')
  };

  const customHints = {
    width: document.getElementById('kk-hint-width'),
    height: document.getElementById('kk-hint-height'),
    depth: document.getElementById('kk-hint-depth')
  };

  const customErrors = {
    width: document.getElementById('kk-err-width'),
    height: document.getElementById('kk-err-height'),
    depth: document.getElementById('kk-err-depth')
  };

  function getDefaultState(product) {
    const ref = product.referenceDimensions || {};
    const sug = product.suggestedDimensions || {};
    const width = ref.width != null ? ref.width : (Array.isArray(sug.width) && sug.width.length ? sug.width[0] : null);
    const height = ref.height != null ? ref.height : (Array.isArray(sug.height) && sug.height.length ? sug.height[0] : null);
    const depth = ref.depth != null ? ref.depth : (Array.isArray(sug.depth) && sug.depth.length ? sug.depth[0] : null);

    return {
      mode: 'preset',
      preset: { width, height, depth },
      customRaw: {
        width: width != null ? String(width) : '',
        height: height != null ? String(height) : '',
        depth: depth != null ? String(depth) : ''
      },
      hasUserChanged: false
    };
  }

  function getProductState(product) {
    if (!stateByProductId.has(product.id)) {
      stateByProductId.set(product.id, getDefaultState(product));
    }
    return stateByProductId.get(product.id);
  }

  function parseDimensionNumber(raw) {
    if (raw == null) return NaN;
    const cleaned = String(raw).trim().replace(',', '.');
    if (!/^-?\d+(?:\.\d+)?$/.test(cleaned)) return NaN;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  }

  function validateAxis(product, axis, rawValue) {
    const labelMap = { width: 'Genişlik', height: 'Yükseklik', depth: 'Derinlik' };
    const bounds = (product.technicalBounds && product.technicalBounds[axis]) || { min: 25, max: 300 };
    const str = String(rawValue == null ? '' : rawValue).trim();

    if (!str) {
      return { valid: false, value: null, error: `${labelMap[axis]} ölçüsü boş bırakılamaz.` };
    }
    const num = parseDimensionNumber(str);
    if (Number.isNaN(num)) {
      return { valid: false, value: null, error: `Geçerli bir sayısal ${labelMap[axis].toLowerCase()} değeri girin.` };
    }
    if (num <= 0) {
      return { valid: false, value: null, error: `${labelMap[axis]} 0 veya negatif olamaz.` };
    }
    if (num < bounds.min || num > bounds.max) {
      return {
        valid: false,
        value: null,
        error: `Teknik sınır: ${bounds.min} – ${bounds.max} ${product.unit || 'cm'}`
      };
    }
    return { valid: true, value: Math.round(num * 10) / 10, error: '' };
  }

  function validateCustomState(product, state) {
    const w = validateAxis(product, 'width', state.customRaw.width);
    const h = validateAxis(product, 'height', state.customRaw.height);
    const d = validateAxis(product, 'depth', state.customRaw.depth);
    return {
      valid: w.valid && h.valid && d.valid,
      values: { width: w.value, height: h.value, depth: d.value },
      errors: { width: w.error, height: h.error, depth: d.error }
    };
  }

  function formatRefVal(val, unit) {
    return val != null ? `${val} ${unit}` : 'Özel ölçü';
  }

  function buildProductLink(product) {
    return `${PAGE_BASE_URL}#${product.anchor}`;
  }

  function buildWhatsAppMessage(product, state) {
    const unit = product.unit || 'cm';
    const productLink = buildProductLink(product);

    if (state.mode === 'unknown') {
      return [
        'Merhaba Yeşilay Mutfak,',
        `${product.id} kahve dolabı için fiyat teklifi ve ölçü desteği almak istiyorum.`,
        `Model: ${product.id} - ${product.title}`,
        'Ölçü durumu: Ölçülerimi henüz bilmiyorum (ücretsiz keşif / ölçü desteği talep ediyorum)',
        'Üretim: Özel ölçü',
        `Ürün bağlantısı: ${productLink}`
      ].join('\n');
    }

    let dims = state.preset;
    let dimensionNote = 'Önerilen ölçü seçimi (keşif onayı ile netleşir)';
    if (state.mode === 'custom') {
      const check = validateCustomState(product, state);
      if (check.valid) {
        dims = check.values;
        dimensionNote = 'Müşteri özel ölçüsü';
      }
    }

    return [
      'Merhaba Yeşilay Mutfak,',
      `${product.id} kahve dolabı için fiyat teklifi almak istiyorum.`,
      `Model: ${product.id} - ${product.title}`,
      `Genişlik: ${dims.width != null ? `${dims.width} ${unit}` : 'Özel ölçü'}`,
      `Yükseklik: ${dims.height != null ? `${dims.height} ${unit}` : 'Özel ölçü'}`,
      `Derinlik: ${dims.depth != null ? `${dims.depth} ${unit}` : 'Özel ölçü'}`,
      `Ölçü seçimi: ${dimensionNote}`,
      'Üretim: Özel ölçü',
      `Ürün bağlantısı: ${productLink}`
    ].join('\n');
  }

  function buildWhatsAppUrl(product, state) {
    const msg = buildWhatsAppMessage(product, state);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  function syncCardDisplay(product, state) {
    const card = document.getElementById(product.anchor);
    if (!card) return;

    const unit = product.unit || 'cm';
    const ref = product.referenceDimensions || {};
    const waLink = card.querySelector(`[data-kk-wa-link="${product.id}"]`);
    const noteEl = card.querySelector(`[data-kk-card-note="${product.id}"]`);
    const dimWEl = card.querySelector('[data-kk-card-dim="width"]');
    const dimHEl = card.querySelector('[data-kk-card-dim="height"]');
    const dimDEl = card.querySelector('[data-kk-card-dim="depth"]');

    if (!state.hasUserChanged) {
      card.removeAttribute('data-kk-configured');
      if (dimWEl) {
        dimWEl.textContent = formatRefVal(ref.width, unit);
        dimWEl.classList.toggle('kk-dim-value--custom', ref.width == null);
      }
      if (dimHEl) {
        dimHEl.textContent = formatRefVal(ref.height, unit);
        dimHEl.classList.toggle('kk-dim-value--custom', ref.height == null);
      }
      if (dimDEl) {
        dimDEl.textContent = formatRefVal(ref.depth, unit);
        dimDEl.classList.toggle('kk-dim-value--custom', ref.depth == null);
      }
      if (noteEl) {
        noteEl.textContent = 'Farklı ölçü ve renklerde üretim yapılabilir.';
      }
      return;
    }

    if (state.mode === 'unknown') {
      card.setAttribute('data-kk-configured', 'true');
      if (dimWEl) { dimWEl.textContent = 'Keşif ile'; dimWEl.classList.add('kk-dim-value--custom'); }
      if (dimHEl) { dimHEl.textContent = 'Keşif ile'; dimHEl.classList.add('kk-dim-value--custom'); }
      if (dimDEl) { dimDEl.textContent = 'Keşif ile'; dimDEl.classList.add('kk-dim-value--custom'); }
      if (noteEl) {
        noteEl.textContent = 'Seçiminiz: Ölçülerimi henüz bilmiyorum (keşif desteği)';
      }
      if (waLink) {
        waLink.setAttribute('href', buildWhatsAppUrl(product, state));
      }
      return;
    }

    let dims = state.preset;
    let validForCard = true;
    if (state.mode === 'custom') {
      const check = validateCustomState(product, state);
      validForCard = check.valid;
      if (check.valid) dims = check.values;
    }

    if (validForCard) {
      card.setAttribute('data-kk-configured', 'true');
      if (dimWEl) { dimWEl.textContent = `${dims.width} ${unit}`; dimWEl.classList.remove('kk-dim-value--custom'); }
      if (dimHEl) { dimHEl.textContent = `${dims.height} ${unit}`; dimHEl.classList.remove('kk-dim-value--custom'); }
      if (dimDEl) { dimDEl.textContent = `${dims.depth} ${unit}`; dimDEl.classList.remove('kk-dim-value--custom'); }
      if (noteEl) {
        const modeTxt = state.mode === 'custom' ? 'Özel ölçü' : 'Önerilen ölçü';
        noteEl.textContent = `Seçiminiz: ${dims.width} × ${dims.height} × ${dims.depth} ${unit} (${modeTxt})`;
      }
      if (waLink) {
        waLink.setAttribute('href', buildWhatsAppUrl(product, state));
      }
    }
  }

  function renderPresetAxis(product, state, axis) {
    const container = chipContainers[axis];
    if (!container) return;
    container.innerHTML = '';

    const values = (product.suggestedDimensions && product.suggestedDimensions[axis]) || [];
    const verifiedVal = product.referenceDimensions ? product.referenceDimensions[axis] : null;
    const selectedVal = state.preset[axis];
    const unit = product.unit || 'cm';

    values.forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kk-chip';
      btn.setAttribute('data-kk-axis', axis);
      btn.setAttribute('data-kk-value', String(val));
      btn.setAttribute('aria-pressed', selectedVal === val ? 'true' : 'false');

      const textSpan = document.createElement('span');
      textSpan.textContent = `${val} ${unit}`;
      btn.appendChild(textSpan);

      if (verifiedVal === val) {
        const refBadge = document.createElement('span');
        refBadge.className = 'kk-chip-ref';
        refBadge.textContent = 'Referans';
        btn.appendChild(refBadge);
      }

      container.appendChild(btn);
    });

    if (selectedLabels[axis]) {
      selectedLabels[axis].textContent = selectedVal != null ? `${selectedVal} ${unit}` : 'Seçilmedi';
    }
  }

  function updateModalPreviewAndCta(product, state, showValidationErrors) {
    const unit = product.unit || 'cm';
    let isValid = true;

    if (state.mode === 'custom') {
      const check = validateCustomState(product, state);
      isValid = check.valid;

      (['width', 'height', 'depth']).forEach((axis) => {
        const input = customInputs[axis];
        const errEl = customErrors[axis];
        const errMsg = check.errors[axis];
        const shouldShow = showValidationErrors || (input && input.dataset.touched === 'true');
        if (input) {
          input.setAttribute('aria-invalid', shouldShow && errMsg ? 'true' : 'false');
        }
        if (errEl) {
          errEl.textContent = shouldShow && errMsg ? errMsg : '';
        }
      });

      if (errorBannerEl) {
        if (showValidationErrors && !check.valid) {
          errorBannerEl.hidden = false;
          errorBannerEl.textContent = 'Lütfen sıfır, negatif veya teknik sınır dışındaki ölçüleri düzeltin.';
        } else {
          errorBannerEl.hidden = true;
          errorBannerEl.textContent = '';
        }
      }
    } else if (errorBannerEl) {
      errorBannerEl.hidden = true;
      errorBannerEl.textContent = '';
    }

    if (previewEl) {
      if (state.mode === 'custom' && !isValid) {
        previewEl.textContent = `Model: ${product.id} - ${product.title}\nLütfen geçerli genişlik, yükseklik ve derinlik (${unit}) değerleri girin veya "Ölçülerimi Bilmiyorum" seçeneğini kullanın.`;
      } else {
        previewEl.textContent = buildWhatsAppMessage(product, state);
      }
    }

    if (waBtn) {
      if (state.mode === 'custom' && !isValid) {
        waBtn.setAttribute('aria-disabled', 'true');
        waBtn.setAttribute('href', '#');
      } else {
        waBtn.removeAttribute('aria-disabled');
        waBtn.setAttribute('href', buildWhatsAppUrl(product, state));
      }
    }
  }

  function renderModal(product, showValidationErrors) {
    const state = getProductState(product);
    const unit = product.unit || 'cm';
    const ref = product.referenceDimensions || {};

    if (thumbEl) {
      thumbEl.removeAttribute('srcset');
      thumbEl.removeAttribute('sizes');
      thumbEl.loading = 'eager';
      thumbEl.decoding = 'sync';
      if (thumbEl.dataset.currentSrc !== product.main_image) {
        thumbEl.removeAttribute('src');
        thumbEl.src = product.main_image;
        thumbEl.dataset.currentSrc = product.main_image;
      }
      thumbEl.alt = `${product.id} ${product.title}`;
    }
    if (codeEl) codeEl.textContent = product.id;
    if (catEl) catEl.textContent = product.categoryLabel;
    if (titleEl) titleEl.textContent = product.title;
    if (refWEl) refWEl.textContent = formatRefVal(ref.width, unit);
    if (refHEl) refHEl.textContent = formatRefVal(ref.height, unit);
    if (refDEl) refDEl.textContent = formatRefVal(ref.depth, unit);

    if (archNoteEl) {
      if (product.architectureNote) {
        archNoteEl.hidden = false;
        archNoteEl.textContent = `Mimari not: ${product.architectureNote}`;
      } else {
        archNoteEl.hidden = true;
        archNoteEl.textContent = '';
      }
    }

    modeTabs.forEach((tab) => {
      const m = tab.getAttribute('data-kk-mode');
      tab.setAttribute('aria-selected', m === state.mode ? 'true' : 'false');
    });

    Object.keys(panels).forEach((key) => {
      if (panels[key]) panels[key].hidden = key !== state.mode;
    });

    (['width', 'height', 'depth']).forEach((axis) => {
      renderPresetAxis(product, state, axis);
      const input = customInputs[axis];
      const hint = customHints[axis];
      const bounds = (product.technicalBounds && product.technicalBounds[axis]) || { min: 25, max: 300 };
      if (hint) {
        hint.textContent = `Teknik aralık: ${bounds.min}–${bounds.max} ${unit}`;
      }
      if (input && input.value !== state.customRaw[axis]) {
        input.value = state.customRaw[axis];
      }
    });

    updateModalPreviewAndCta(product, state, showValidationErrors);
  }

  function openConfigurator(productId, triggerEl) {
    const product = productsById.get(productId);
    if (!product) return;

    activeProductId = productId;
    lastTriggerEl = triggerEl || document.activeElement;

    // Özel ölçü input touched flaglerini o ürün açılışında temizle
    (['width', 'height', 'depth']).forEach((axis) => {
      if (customInputs[axis]) {
        customInputs[axis].dataset.touched = 'false';
        customInputs[axis].setAttribute('aria-invalid', 'false');
      }
      if (customErrors[axis]) customErrors[axis].textContent = '';
    });

    renderModal(product, false);

    backdrop.setAttribute('data-open', 'true');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('kk-modal-lock');

    if (closeBtn) {
      window.requestAnimationFrame(() => closeBtn.focus());
    }
  }

  function closeConfigurator() {
    if (activeProductId) {
      const product = productsById.get(activeProductId);
      if (product) {
        const state = getProductState(product);
        if (state.hasUserChanged) {
          syncCardDisplay(product, state);
        }
      }
    }

    backdrop.removeAttribute('data-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('kk-modal-lock');
    activeProductId = null;

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  // Kartlardaki "Ölçü Seçenekleri" butonları için tekil delegation dinleyicisi
  document.addEventListener('click', (event) => {
    const openTrigger = event.target.closest ? event.target.closest('[data-kk-open]') : null;
    if (openTrigger) {
      const pid = openTrigger.getAttribute('data-kk-open');
      openConfigurator(pid, openTrigger);
      return;
    }

    if (event.target === backdrop) {
      closeConfigurator();
      return;
    }

    if (!activeProductId) return;
    const product = productsById.get(activeProductId);
    if (!product) return;
    const state = getProductState(product);

    const tabBtn = event.target.closest ? event.target.closest('[data-kk-mode]') : null;
    if (tabBtn && dialog.contains(tabBtn)) {
      const nextMode = tabBtn.getAttribute('data-kk-mode');
      if (nextMode && panels[nextMode]) {
        state.mode = nextMode;
        state.hasUserChanged = true;
        renderModal(product, false);
        syncCardDisplay(product, state);
      }
      return;
    }

    const chipBtn = event.target.closest ? event.target.closest('[data-kk-axis][data-kk-value]') : null;
    if (chipBtn && dialog.contains(chipBtn)) {
      const axis = chipBtn.getAttribute('data-kk-axis');
      const val = Number(chipBtn.getAttribute('data-kk-value'));
      if (axis && Number.isFinite(val)) {
        state.mode = 'preset';
        state.preset[axis] = val;
        state.customRaw[axis] = String(val);
        state.hasUserChanged = true;
        renderModal(product, false);
        syncCardDisplay(product, state);
      }
    }
  });

  (['width', 'height', 'depth']).forEach((axis) => {
    const input = customInputs[axis];
    if (!input) return;
    input.addEventListener('input', () => {
      if (!activeProductId) return;
      const product = productsById.get(activeProductId);
      if (!product) return;
      const state = getProductState(product);
      input.dataset.touched = 'true';
      state.mode = 'custom';
      state.customRaw[axis] = input.value;
      state.hasUserChanged = true;
      updateModalPreviewAndCta(product, state, false);
      syncCardDisplay(product, state);
    });
  });

  if (waBtn) {
    waBtn.addEventListener('click', (event) => {
      if (!activeProductId) return;
      const product = productsById.get(activeProductId);
      if (!product) return;
      const state = getProductState(product);
      state.hasUserChanged = true;

      if (state.mode === 'custom') {
        const check = validateCustomState(product, state);
        if (!check.valid) {
          event.preventDefault();
          (['width', 'height', 'depth']).forEach((axis) => {
            if (customInputs[axis]) customInputs[axis].dataset.touched = 'true';
          });
          updateModalPreviewAndCta(product, state, true);
          const firstInvalid = (['width', 'height', 'depth']).find((ax) => !check.errors[ax] ? false : true);
          if (firstInvalid && customInputs[firstInvalid]) {
            customInputs[firstInvalid].focus();
          }
          return;
        }
      }

      waBtn.setAttribute('href', buildWhatsAppUrl(product, state));
      syncCardDisplay(product, state);
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeConfigurator);
  if (applyCloseBtn) applyCloseBtn.addEventListener('click', closeConfigurator);

  // Klavye Escape & Focus Trap
  document.addEventListener('keydown', (event) => {
    if (backdrop.getAttribute('data-open') !== 'true') return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeConfigurator();
      return;
    }

    if (event.key === 'Tab') {
      const focusables = Array.from(
        dialog.querySelectorAll('a[href]:not([aria-disabled="true"]), button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.closest('[hidden]') && el.offsetParent !== null);

      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
