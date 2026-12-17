type ConversionParameters = {
  send_to: string
  value?: number
  currency?: 'USD'
}

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      event: 'conversion',
      parameters: ConversionParameters,
    ) => void
  }
}

// Queue real taps even before React hydrates. No URLs, form values or
// customer identifiers enter the queue. Google consent defaults run first.
export const contactTrackingScript = `(function () {
  var last = { phone: -Infinity, whatsapp: -Infinity };
  document.addEventListener('click', function (e) {
    if (!e.isTrusted || e.button !== 0) return;
    var link = e.target.closest && e.target.closest('a[data-contact]');
    if (!link) return;
    var kind = link.dataset.contact;
    var phone = kind === 'phone' && link.protocol === 'tel:';
    var chat = kind === 'whatsapp' && link.origin === 'https://wa.me';
    if (!phone && !chat) return;
    var now = performance.now();
    if (now - last[kind] < 1500) return;
    last[kind] = now;
    try {
      if (chat) window.dataLayer.push({event: 'contact_click'});
      else {
        window.dataLayer.push({event: 'verified_phone_click'});
        window.gtag('event', 'conversion', {
          send_to: 'AW-18535502279/1InDCOPy0McdEMejtYZF', value: 1, currency: 'USD'
        });
      }
    } catch (_) {}
  }, true);
})();`
