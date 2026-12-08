import type { Language } from '../data/content'
import { imageSrcSet, imageUrl } from '../data/images'

const cards = [
  {
    area: 'house',
    label: { en: 'House Cleaning', ar: 'تنظيف المنازل' },
    alt: { en: 'Cleaners vacuuming a rug and tidying a villa living room', ar: 'عاملان ينظفان السجادة ويرتبان غرفة المعيشة في فيلا' },
  },
  {
    area: 'surface',
    label: { en: 'Surface Cleaning', ar: 'تنظيف الأسطح' },
    alt: {
      en: 'A cleaner in a Star Cleaning polo using a blue rotary floor polisher',
      ar: 'عامل يرتدي قميص ستار كلينينج ويستخدم آلة زرقاء دوارة لتلميع الأرضيات',
    },
  },
  {
    area: 'residential',
    label: { en: 'Residential Cleaning', ar: 'تنظيف العقارات السكنية' },
    alt: { en: 'A cleaner using an extraction nozzle on a cream apartment sofa', ar: 'عامل ينظف أريكة كريمية في شقة بفوهة تنظيف المفروشات' },
  },
  {
    area: 'windows',
    label: { en: 'Windows Cleaning', ar: 'تنظيف النوافذ' },
    alt: { en: 'A cleaner using a squeegee on a tall interior window', ar: 'عامل يمسح زجاج نافذة طويلة من الداخل بممسحة زجاج' },
  },
] as const

export function ServiceMosaic({ lang }: { lang: Language }) {
  return (
    <ul
      className="service-mosaic"
      role="list"
      aria-label={lang === 'ar' ? 'صور خدمات التنظيف' : 'Cleaning service gallery'}
    >
      {cards.map(({ area, label, alt }) => (
        <li
          className={`service-mosaic-card service-mosaic-${area}`}
          key={area}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <img
            src={imageUrl(`mosaic-${area}.webp`, area === 'house' ? 720 : 420)}
            srcSet={imageSrcSet(
              `mosaic-${area}.webp`,
              area === 'house' ? [360, 560, 720, 960, 1440] : [200, 320, 420, 560, 720],
            )}
            sizes={area === 'house'
              ? '(max-width: 760px) calc(100vw - 48px), (max-width: 980px) calc(100vw - 64px), 894px'
              : '(max-width: 760px) calc((100vw - 60px) / 2), (max-width: 980px) 50vw, 498px'}
            alt={alt[lang]}
            loading="lazy"
            decoding="async"
          />
          <span className="service-mosaic-label">{label[lang]}</span>
        </li>
      ))}
    </ul>
  )
}
