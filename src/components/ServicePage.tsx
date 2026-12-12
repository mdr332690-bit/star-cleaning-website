import { pushGtmEvent } from '../data/gtm'
import { useContext, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { apartmentCopy } from '../data/apartmentCleaning'
import { specialistFaqs } from '../data/specialistFaqs'
import { diwaniyaCopy, diwaniyaAdditionalFaqs } from '../data/diwaniyaCleaning'
import { bookingCopy } from '../data/booking'
import { serviceContact, whatsAppLink } from '../data/contact'
import { copy } from '../data/content'
import type { Language } from '../data/content'
import { propertyBookLabel, propertyImageNote } from '../data/propertyCleaning'
import { imageSrcSet, imageUrl, serviceHeroImage } from '../data/images'
import { homePath, serviceImageFile, serviceLabels, servicePages, servicePath, sofaAdditionalFaqs } from '../data/servicePages'
import type { ServicePageData } from '../data/servicePages'
import {
  Brand,
  HeaderBrand,
  OfferTicker,
  Eyebrow,
  Modal,
  ContactActions,
  ContactNumber,
  CopyrightYear,
} from './SiteUI'
import { LazyBooking } from './LazyBooking'
import { Icon } from './Icon'
import { LanguageLink } from './LanguageLink'
import { PromotionBanner } from './PromotionBanner'
import { GoogleBusinessLinks } from './GoogleBusinessLinks'
import { LocalEnquiryGuide } from './LocalEnquiryGuide'
import { ApartmentCleaningDetails } from './ApartmentCleaningDetails'
import { ContactContext } from './ContactContext'

const apartmentRelatedServices = ['home', 'villa', 'deep', 'sofa-only', 'carpet']

export function ServicePage({
  lang,
  service,
}: {
  lang: Language
  service: ServicePageData
}) {
  const contact = serviceContact(service.id)

  return (
    <ContactContext key={`${lang}:${service.id}`} value={contact}>
      <ServicePageContent lang={lang} service={service} />
    </ContactContext>
  )
}

function ServicePageContent({
  lang,
  service,
}: {
  lang: Language
  service: ServicePageData
}) {
  const [bookingOpen, setBookingOpen] = useState(false)
  const contact = useContext(ContactContext)
  const t = copy[lang]
  const labels = serviceLabels[lang]
  const home = homePath(lang)
  const isApartment = service.id === 'apartment'
  const isArabicApartment = isApartment && lang === 'ar'
  const apartment = apartmentCopy[lang]
  const diwaniya = service.id === 'diwaniya' ? diwaniyaCopy[lang] : undefined
  const property = service.id === 'jakhour' || service.id === 'farmhouse' ? service : undefined
  const prioritizeServiceIntro =
    service.id === 'villa' || service.id === 'sofa-only' || service.id === 'sofa'
  const quoteActions = isApartment || !!diwaniya || !!property
  const imageNote = property ? propertyImageNote[lang] : diwaniya?.imageNote ?? (isApartment ? apartment.imageNote : t.mediaNote)
  const whatsappMessage =
    property?.whatsappMessage[lang] ??
    diwaniya?.whatsappMessage ??
    (isApartment
      ? apartment.whatsappMessage
      : lang === 'ar'
        ? `السلام عليكم، أود طلب عرض سعر لخدمة ${service.title.ar}. ما المواعيد المتاحة؟`
        : `Hello, could I get a quote for ${service.title.en.toLowerCase()} and your available dates?`)
  const comparisonId = isApartment ? 'home' : service.page.compareId
  const comparison = servicePages.find((item) => item.id === comparisonId)!
  const ctaLabel = property
    ? propertyBookLabel[lang]
    : quoteActions || prioritizeServiceIntro
      ? t.requestQuote
      : labels.enquiry
  const ctaIcon = quoteActions || prioritizeServiceIntro ? 'calendar-check' : 'whatsapp'
  const whatsappHref = whatsAppLink(contact, whatsappMessage)
  const openBooking = () => setBookingOpen(true)
  const serviceActions = (
    <div className="apartment-actions">
      <button
        className="button button-primary"
        aria-haspopup="dialog"
        onClick={openBooking}
      >
        <Icon name="calendar-check" />
        {ctaLabel}
        <Icon name="arrow" size={17} className="apartment-action-arrow" />
      </button>
      {property && <ContactActions lang={lang} whatsappHref={whatsappHref} />}
      {!property && whatsappHref && (
        <a
          className="button button-outline"
          href={whatsappHref}
          onClick={(event) => { if (event.isTrusted) pushGtmEvent('contact_click') }}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" />
          {diwaniya?.whatsappLabel ?? t.whatsapp}
        </a>
      )}
    </div>
  )

  return (
    <div
      className={
        isApartment
          ? 'site service-page apartment-page'
          : property
            ? 'site service-page property-cleaning-page'
            : diwaniya
            ? 'site service-page diwaniya-page'
            : 'site service-page'
      }
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <div className="announcement">
        <div className="container announcement-inner">
          <p>{t.announcement}</p>
          <span>
            <Icon name="pin" size={13} />
            {t.location}
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <HeaderBrand lang={lang} href={home} />
          <div className="header-actions">
            <LanguageLink lang={lang} slug={service.page.slug} />
            <button
              className="button button-primary header-book"
              aria-haspopup="dialog"
              onClick={openBooking}
            >
              <Icon name={ctaIcon} size={18} />
              {ctaLabel}
            </button>
          </div>
        </div>
        <OfferTicker lang={lang} />
        <ContactActions
          lang={lang}
          showNumber
          className="container header-contact"
          whatsappHref={whatsappHref}
        />
      </header>
      <main id="main" tabIndex={-1}>
        {!isApartment && !prioritizeServiceIntro && <PromotionBanner lang={lang} whatsappHref={whatsappHref} />}
        <div className="container">
          <nav className="breadcrumbs" aria-label={labels.breadcrumb}>
            <ol>
              <li>
                <Link to={lang === 'ar' ? '/ar' : '/'}>{t.nav[0]}</Link>
              </li>
              <li aria-current="page">{service.page.heading[lang]}</li>
            </ol>
          </nav>
          <section className="service-intro" aria-labelledby="service-heading">
            <div>
              <Eyebrow>{t.servicesEyebrow}</Eyebrow>
              <h1 id="service-heading">{service.page.heading[lang]}</h1>
              {isArabicApartment && serviceActions}
              <p className="service-lead">{service.page.intro[lang]}</p>
              {isArabicApartment && (
                <p className="service-lead apartment-quote-guide">{apartmentCopy.ar.quoteGuide}</p>
              )}
              <p className="enquiry-scope">
                {bookingCopy[lang].serviceBoundary}
              </p>
              {quoteActions ? (
                !isArabicApartment && serviceActions
              ) : (
                <button className="button button-primary" aria-haspopup="dialog" onClick={openBooking}>
                  <Icon name={ctaIcon} />
                  {ctaLabel}
                  <Icon name="arrow" size={17} />
                </button>
              )}
            </div>
            <figure>
              <img
                {...serviceHeroImage(serviceImageFile(service, lang), diwaniya ? 88 : undefined)}
                width={property ? 768 : diwaniya ? 1672 : 1000}
                height={property ? 512 : diwaniya ? 941 : isApartment ? 750 : 850}
                alt={service.imageAlt[lang]}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>
                {imageNote}
              </figcaption>
            </figure>
          </section>
        </div>
        {prioritizeServiceIntro && <PromotionBanner lang={lang} whatsappHref={whatsappHref} />}
        {isApartment ? (
          <ApartmentCleaningDetails lang={lang} />
        ) : (
          <section className="section service-body">
            <div className="container service-body-grid">
              <div>
                <h2>{labels.overview}</h2>
                <p>{service.detail[lang]}</p>
                <h2>{service.page.planningTitle[lang]}</h2>
                <p>{service.page.planning[lang]}</p>
                <h2>{service.page.careTitle[lang]}</h2>
                <p>{service.page.care[lang]}</p>
                <p className="service-comparison">
                  {service.page.compareIntro[lang]}{' '}
                  <Link
                    to={
                      lang === 'ar'
                        ? '/ar/services/$service'
                        : '/services/$service'
                    }
                    params={{ service: comparison.page.slug }}
                  >
                    {comparison.page.heading[lang]}
                  </Link>
                  .
                </p>
              </div>
              <aside className="service-scope" aria-labelledby="scope-heading">
                <Icon name={service.icon} size={28} />
                <h2 id="scope-heading">{labels.scope}</h2>
                <ul className="check-list">
                  {service.includes[lang].map((item) => (
                    <li key={item}>
                      <span className="check-disc">
                        <Icon name="check" size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="scope-note">{t.scopeNote}</p>
                {property && (
                  <img
                    className="property-detail-image"
                    src={imageUrl(property.detailImage.file, 480)}
                    srcSet={imageSrcSet(property.detailImage.file, [320, 480, 640, 900])}
                    sizes="(max-width: 760px) calc(100vw - 88px), (max-width: 1352px) 34vw, 420px"
                    width={768}
                    height={512}
                    loading="lazy"
                    decoding="async"
                    alt={property.detailImage.alt[lang]}
                  />
                )}
              </aside>
            </div>
          </section>
        )}
        <LocalEnquiryGuide lang={lang} service={service} />
        <section className="section service-faq">
          <div className="container service-reading-width">
            <Eyebrow>{t.faqEyebrow}</Eyebrow>
            <h2>{isApartment ? apartment.faqTitle : labels.faq}</h2>
            <div className="faq-list">
              {(isApartment
                ? apartment.faqs
                : service.id === 'sofa'
                  ? [[service.page.question[lang], service.page.answer[lang]], ...sofaAdditionalFaqs[lang]]
                  : service.id === 'sofa-only' || service.id === 'carpet'
                    ? [[service.page.question[lang], service.page.answer[lang]], ...specialistFaqs[service.id][lang]]
                    : property
                      ? [[service.page.question[lang], service.page.answer[lang]], ...property.faqs[lang]]
                      : service.id === 'diwaniya'
                    ? [[service.page.question[lang], service.page.answer[lang]], ...diwaniyaAdditionalFaqs[lang]]
                    : [[service.page.question[lang], service.page.answer[lang]]]
              ).map(([question, answer]) => (
                <details className="faq-item" key={question}>
                  <summary>
                    {question}
                    <Icon name="plus" size={18} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="section service-enquiry" id="contact">
          <div className="container service-reading-width">
            <Eyebrow>{t.contactEyebrow}</Eyebrow>
            <h2>{isApartment ? apartment.contactTitle : labels.prepare}</h2>
            <p>{isApartment ? apartment.contactIntro : labels.prepareText}</p>
            <p className="enquiry-scope">
              {bookingCopy[lang].serviceBoundary}
            </p>
            <div className="service-contact-number">
              <span>{t.phoneLabel}</span>
              <ContactNumber />
            </div>
            {quoteActions ? (
              serviceActions
            ) : (
              <>
                <ContactActions lang={lang} whatsappHref={whatsappHref} />
                <button className="button button-primary" aria-haspopup="dialog" onClick={openBooking}>
                  <Icon name={ctaIcon} />
                  {ctaLabel}
                </button>
              </>
            )}
            <p className="scope-note">{t.bookingNote}</p>
            <GoogleBusinessLinks lang={lang} />
          </div>
        </section>
        <section className="section related-services">
          <div className="container">
            <h2>{labels.related}</h2>
            <div className="related-service-grid">
              {servicePages
                .filter((item) =>
                  isApartment
                    ? apartmentRelatedServices.includes(item.id)
                    : item.id !== service.id &&
                      (item.id !== 'apartment' ||
                        apartmentRelatedServices.includes(service.id)),
                )
                .map((item) => (
                  <article key={item.id}>
                    <Icon name={item.icon} size={25} />
                    <h3>
                      <Link to={servicePath(lang, item.page.slug)}>
                        {item.page.heading[lang]}
                      </Link>
                    </h3>
                    <p>{item.description[lang]}</p>
                  </article>
                ))}
            </div>
            <Link
              className="text-link"
              to={lang === 'ar' ? '/ar' : '/'}
              hash="services"
            >
              {labels.home}
              <Icon name="arrow" size={17} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container service-footer">
          <Brand lang={lang} href={home} showTagline />
          <nav aria-label={t.footerExplore}>
            <Link to={lang === 'ar' ? '/ar' : '/'}>{t.nav[0]}</Link>
            <Link to={lang === 'ar' ? '/ar' : '/'} hash="about">
              {t.nav[1]}
            </Link>
            <Link to={servicePath(lang, service.page.slug)} hash="contact">
              {t.nav[4]}
            </Link>
          </nav>
          <LanguageLink lang={lang} slug={service.page.slug} />
        </div>
        <div className="container service-google-links">
          <GoogleBusinessLinks lang={lang} footer />
        </div>
        <div className="container footer-bottom">
          <span>
            © <CopyrightYear /> {t.copyright}
          </span>
          <span>{imageNote}</span>
        </div>
      </footer>
      {bookingOpen && (
        <Modal onClose={() => setBookingOpen(false)} closeLabel={t.close}>
          <LazyBooking lang={lang} initialService={service.id === 'sofa-only' ? 'sofa' : service.id} />
        </Modal>
      )}
    </div>
  )
}
