import type { ServicePageData } from './servicePages'
import { site } from './site'

export type Contact = Pick<typeof site, 'phone' | 'phoneDisplay' | 'whatsappNumber'>

const serviceContacts = {
  upholstery: '55305700',
  general: '51465600',
} as const

const serviceGroups = {
  'sofa-only': 'upholstery',
  carpet: 'upholstery',
  sofa: 'upholstery',
  diwaniya: 'upholstery',
  home: 'general',
  villa: 'general',
  apartment: 'general',
  deep: 'general',
  office: 'general',
  jakhour: 'primary',
  farmhouse: 'primary',
} satisfies Record<ServicePageData['id'], keyof typeof serviceContacts | 'primary'>

export function serviceContact(id: ServicePageData['id']): Contact {
  const group = serviceGroups[id]
  if (group === 'primary') return site

  const localNumber = serviceContacts[group]
  return {
    phone: `+965${localNumber}`,
    phoneDisplay: `+965 ${localNumber}`,
    whatsappNumber: `965${localNumber}`,
  }
}

export function whatsAppLink(contact: Contact, message?: string) {
  if (!contact.whatsappNumber) return undefined
  const query = message === undefined ? '' : `?text=${encodeURIComponent(message)}`
  return `https://wa.me/${contact.whatsappNumber}${query}`
}
