declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

export const consentPreferenceKey = 'star-consent-v1'

function googleConsent(analytics: boolean, adStorage: boolean, measurement = false) {
  return {
    ad_storage: adStorage ? 'granted' : 'denied',
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_user_data: measurement ? 'granted' : 'denied',
    ad_personalization: 'denied',
  }
}

export const consentPreferences = {
  rejected: googleConsent(false, false),
  accepted: googleConsent(true, true), // Previous Accept never authorized ad_user_data.
  analytics: googleConsent(true, false),
  measurement: googleConsent(false, true, true),
  both: googleConsent(true, true, true),
}

export function updateGoogleConsent(preference: keyof typeof consentPreferences) {
  function queueCommand(..._args: unknown[]) {
    ;(window.dataLayer ??= []).push(arguments)
  }
  queueCommand('consent', 'update', consentPreferences[preference])
}

export function pushGtmEvent(event: 'contact_click' | 'booking_success') {
  if (typeof window === 'undefined') return
  try {
    const dataLayer = (window.dataLayer ??= [])
    dataLayer.push({ event })
  } catch {
    return
  }
}
