declare global {
  interface Window {
    dataLayer?: unknown[]
  }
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
