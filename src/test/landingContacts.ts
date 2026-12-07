import { strict as assert } from 'node:assert'

const localNumbers: Record<string, string> = {
  '/': '50258260',
  '/services/sofa-cleaning': '55305700',
  '/services/carpet-cleaning': '55305700',
  '/services/sofa-carpet-cleaning': '55305700',
  '/diwaniya-cleaning': '55305700',
  '/services/house-cleaning': '51465600',
  '/services/villa-cleaning': '51465600',
  '/services/apartment-cleaning': '51465600',
  '/services/deep-cleaning': '51465600',
  '/services/office-cleaning': '51465600',
  '/services/jakhour-cleaning': '50258260',
  '/services/farmhouse-cleaning': '50258260',
}

export function expectedLandingContact(path: string) {
  const englishPath = path.replace(/^\/ar(?=\/|$)/, '') || '/'
  const number = localNumbers[englishPath]
  assert(number, `No expected contact for ${path}`)
  return {
    phone: `+965${number}`,
    display: `+965 ${number}`,
    whatsappPath: `/965${number}`,
  }
}
