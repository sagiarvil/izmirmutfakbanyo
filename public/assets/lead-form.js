(() => {
  'use strict';
  const form = document.getElementById('ym-lead-form');
  if (!form) return;
  const status = document.getElementById('ym-form-message');
  const submit = form.querySelector('button[type="submit"]');
  const qs = new URLSearchParams(window.location.search);
  let formStarted = false;
  let isSubmitting = false;

  const generateIdempotencyKey = () =>
    window.crypto?.randomUUID
      ? window.crypto.randomUUID()
      : '00000000-0000-4000-8000-' + Date.now().toString(16).padStart(12, '0').slice(0, 12);

  let key = generateIdempotencyKey();

  const track = (event, extra = {}) => {
    const payload = {
      service: 'commercial_fitout',
      page_path: '/projelendirme/',
      ...extra
    };
    if (typeof window.__ymEmitEvent === 'function') {
      window.__ymEmitEvent(event, payload);
    } else if (typeof window.gtag === 'function') {
      window.gtag('event', event, payload);
    }
  };

  form.addEventListener('focusin', () => {
    if (!formStarted) {
      track('generate_lead_form_start');
      formStarted = true;
    }
  }, { once: true });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!form.reportValidity()) return;

    isSubmitting = true;
    if (submit) submit.disabled = true;
    if (status) {
      status.className = 'text-xs text-amber-400 font-semibold mt-3';
      status.textContent = 'Talebiniz güvenli hatta iletiliyor…';
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.privacy_ack = form.querySelector('[name="privacy_ack"]')?.checked || false;
    data.marketing_opt_in = form.querySelector('[name="marketing_opt_in"]')?.checked || false;
    data.idempotency_key = key;

    for (const item of ['utm_source', 'utm_medium', 'utm_campaign']) {
      data[item] = (qs.get(item) || '').replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 100);
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      let body = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }

      if (response.ok && body && body.accepted === true) {
        if (status) {
          status.className = 'text-xs text-emerald-400 font-semibold mt-3';
          status.textContent = 'Talebiniz başarıyla kaydedildi. Mimari ekibimiz en kısa sürede dönüş sağlayacaktır.';
        }
        if (!body.duplicate) {
          track('generate_lead', {
            sector: String(data.sector || 'unspecified').slice(0, 32),
            timeline: String(data.timeline || 'unspecified').slice(0, 24)
          });
        }
        form.reset();
        key = generateIdempotencyKey();
        if (submit) submit.disabled = true;
      } else {
        throw new Error(`API_${response.status}`);
      }
    } catch {
      // K13: Sunucu kaydı doğrulanmadan asla generate_lead tetiklenmez
      if (status) {
        status.className = 'text-xs text-amber-300 font-semibold mt-3';
        status.textContent = 'Form sunucusuna şu anda erişilemiyor. Talebiniz kaybolmaması için aşağıdaki WhatsApp Proje Hattı (0544 634 83 44) veya Merkez Hat (0532 426 17 88) üzerinden doğrudan ulaşabilirsiniz.';
      }
      track('lead_submit_unavailable');
      if (submit) submit.disabled = false;
    } finally {
      isSubmitting = false;
    }
  });
})();
