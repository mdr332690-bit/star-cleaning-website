// Image CDN does not upscale these originals. Keep requested widths and srcset
// descriptors aligned with the pixels actually returned by the CDN.
const nativeWidths: Record<string, number> = {
  'cleaning-team.png': 928,
  'cleaning-detail.png': 1200,
  'home.jpg': 1000,
  'office.jpg': 1000,
  'villa.jpg': 1000,
  'star-cleaning-kuwait.jpg': 1200,
  'star-cleaning-gold-logo.png': 712,
  'diwaniya-cleaning-en.webp': 1672,
  'diwaniya-cleaning-ar.webp': 1672,
  'jakhour-cleaning-kuwait.webp': 768,
  'jakhour-carpet-cleaning.webp': 768,
  'farmhouse-cleaning-kuwait.webp': 768,
  'farmhouse-seating-cleaning.webp': 768,
}

const imageWidth = (file: string, width: number) =>
  Math.min(width, nativeWidths[file] ?? width)

export const imageUrl = (file: string, width: number, quality = 78) =>
  `/.netlify/images?url=/img/${file}&w=${imageWidth(file, width)}&fm=webp&q=${quality}`

export const serviceSocialImage = (file: string) => {
  const width = imageWidth(file, 900)
  const height = Math.round(width * 473 / 900)
  return {
    path: `/.netlify/images?url=/img/${file}&w=${width}&h=${height}&fit=cover&fm=jpg&q=80`,
    width,
    height,
  }
}

export const imageSrcSet = (file: string, widths: number[], quality = 78) =>
  [...new Set(widths.map((width) => imageWidth(file, width)))]
    .map((width) => `${imageUrl(file, width, quality)} ${width}w`)
    .join(', ')

// Share the exact responsive candidates between HTML images and head preloads.
// A mismatch can download a second, unused hero image on mobile devices.
const homeHeroQuality = 74
export const homeHeroImage = {
  src: imageUrl('cleaning-team.png', 1000, homeHeroQuality),
  srcSet: imageSrcSet(
    'cleaning-team.png',
    [360, 480, 600, 640, 800, 928],
    homeHeroQuality,
  ),
  sizes:
    '(max-width: 760px) calc(100vw - 48px), (max-width: 1352px) 46vw, 585px',
}

export const serviceHeroImage = (file: string, quality = 78) => ({
  src: imageUrl(file, 1000, quality),
  srcSet: imageSrcSet(file, [320, 400, 480, 640, 800, 1000, 1200], quality),
  sizes:
    '(max-width: 380px) calc(100vw - 34px), (max-width: 760px) calc(100vw - 42px), (max-width: 1352px) 43vw, 570px',
})
