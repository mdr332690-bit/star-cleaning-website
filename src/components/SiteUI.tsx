import { pushGtmEvent } from '../data/gtm'
import { useContext, useEffect, useRef, useState } from 'react'
import type { MouseEventHandler, ReactNode } from 'react'
import { copy, promotionCopy } from '../data/content'
import type { Language } from '../data/content'
import { whatsAppLink } from '../data/contact'
import { trackPhoneClick } from '../data/googleAds'
import { imageSrcSet, imageUrl } from '../data/images'
import { Icon } from './Icon'
import { ContactContext } from './ContactContext'


export function CopyrightYear() {
  const year = String(new Date().getFullYear())
  const yearElement = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    // A prerendered footer can outlive the year in which it was built.
    if (yearElement.current && yearElement.current.textContent !== year) {
      yearElement.current.textContent = year
    }
  }, [year])

  return <span ref={yearElement} suppressHydrationWarning>{year}</span>
}

export function OfferTicker({ lang }: { lang: Language }) {
  const [paused, setPaused] = useState(false)
  const offer = promotionCopy[lang]
  const message = lang === 'ar'
    ? `${offer.discountWord} ${offer.discount} ${offer.scope}`
    : `${offer.discount} ${offer.discountWord} · ${offer.scope}`
  const toggle = lang === 'ar'
    ? (paused ? 'تشغيل العرض المتحرك' : 'إيقاف العرض المتحرك مؤقتاً')
    : (paused ? 'Play offer banner' : 'Pause offer banner')

  return (
    <div className="premium-offer-ticker">
      <span className="premium-visually-hidden">{message}</span>
      <div className="premium-offer-window" aria-hidden="true">
        <div className={`premium-offer-track ${paused ? 'is-paused' : ''}`}>
          {[0, 1].map((group) => (
            <div className="premium-offer-group" key={group}>
              {[0, 1, 2].map((item) => (
                <span className="premium-offer-item" dir={lang === 'ar' ? 'rtl' : 'ltr'} key={item}>
                  <span className="premium-offer-star">✦</span> {message}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="premium-offer-pause" aria-label={toggle} onClick={() => setPaused(!paused)}>
        <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
      </button>
    </div>
  )
}

export function ContactActions({
  lang,
  showNumber = false,
  onDark = false,
  className = '',
  onWhatsAppClick,
  whatsappHref,
}: {
  lang: Language
  showNumber?: boolean
  onDark?: boolean
  className?: string
  onWhatsAppClick?: MouseEventHandler<HTMLAnchorElement>
  whatsappHref?: string
}) {
  const t = copy[lang]
  const contact = useContext(ContactContext)
  const chatHref = whatsappHref ?? whatsAppLink(contact)
  return (
    <div className={`contact-actions ${className}`}>
      <a
        className={`button contact-action ${onDark ? 'button-cream' : 'button-outline'}`}
        href={`tel:${contact.phone}`}
        onClick={trackPhoneClick}
      >
        <Icon name="phone" size={19} />
        <span className="contact-action-label">
          <span>{t.callNow}</span>
          {showNumber && <bdi dir="ltr">{contact.phoneDisplay}</bdi>}
        </span>
      </a>
      {chatHref && (
        <a
          className={`button contact-action ${onDark ? 'button-cream' : 'button-primary'}`}
          href={chatHref}
          onClick={onWhatsAppClick ?? ((event) => { if (event.isTrusted) pushGtmEvent('contact_click') })}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" size={19} />
          {t.whatsapp}
        </a>
      )}
    </div>
  )
}

export function ContactNumber() {
  const contact = useContext(ContactContext)
  return (
    <a
      className="contact-number"
      href={`tel:${contact.phone}`}
      onClick={trackPhoneClick}
    >
      <bdi dir="ltr">{contact.phoneDisplay}</bdi>
    </a>
  )
}

const brandLogoFile = 'star-cleaning-gold-logo.png'
const brandLogoSrc = imageUrl(brandLogoFile, 160, 90)
const brandLogoSrcSet = imageSrcSet(brandLogoFile, [56, 80, 112, 160, 240], 90)

function BrandLogo({ sizes }: { sizes: string }) {
  return (
    <img
      className="brand-mark"
      src={brandLogoSrc}
      srcSet={brandLogoSrcSet}
      sizes={sizes}
      alt=""
      width={712}
      height={712}
      fetchPriority="low"
    />
  )
}

function BrandType({
  lang,
  showTagline = false,
}: {
  lang: Language
  showTagline?: boolean
}) {
  return (
    <span className="brand-type" lang={lang}>
      <strong>{lang === 'ar' ? 'ستار كلينينج' : 'STAR CLEANING'}</strong>
      <span>
        {lang === 'ar' ? 'خدمات التنظيف · الكويت' : 'SERVICE KUWAIT'}
      </span>
      {showTagline && (
        <span className="brand-tagline">
          {lang === 'ar'
            ? 'الكويت · عناية في كل تفصيلة'
            : 'KUWAIT · CARE IN EVERY DETAIL'}
        </span>
      )}
    </span>
  )
}

export function HeaderBrand({
  lang,
  href = '#home',
}: {
  lang: Language
  href?: string
}) {
  return (
    <a className="header-brand" href={href}>
      <BrandLogo sizes="(max-width: 768px) 54px, 76px" />
      <BrandType lang={lang} />
    </a>
  )
}

export function Brand({
  lang,
  href = '#home',
  showTagline = false,
}: {
  lang: Language
  href?: string
  showTagline?: boolean
}) {
  return (
    <a className="brand" href={href}>
      <BrandLogo sizes="(max-width: 380px) 40px, (max-width: 1200px) 44px, 48px" />
      <BrandType lang={lang} showTagline={showTagline} />
    </a>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </p>
  )
}

export function Modal({
  children,
  onClose,
  closeLabel,
  wide = false,
}: {
  children: ReactNode
  onClose: () => void
  closeLabel: string
  wide?: boolean
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
    }
  }, [])
  const close = () => {
    dialogRef.current?.close()
    onClose()
  }
  return (
    <dialog
      ref={dialogRef}
      className={`modal ${wide ? 'modal-wide' : ''}`}
      aria-labelledby="dialog-heading"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="modal-panel">
        <button
          className="icon-button modal-close"
          type="button"
          onClick={close}
          aria-label={closeLabel}
        >
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
