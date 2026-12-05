import { Link } from '@tanstack/react-router'
import type { Language } from '../data/content'
import {
  localEnquiryCopy,
  localServiceAdvice,
  serviceGuideLinks,
} from '../data/localSeo'
import { findServicePage, servicePath, type ServicePageData } from '../data/servicePages'
import { Icon } from './Icon'
import { Eyebrow } from './SiteUI'

export function LocalEnquiryGuide({
  lang,
  service,
}: {
  lang: Language
  service: ServicePageData
}) {
  const t = localEnquiryCopy[lang]
  const crossLink = serviceGuideLinks[service.id]
  const linkedService = crossLink && findServicePage(crossLink.target)
  return (
    <section
      className="section location-section"
      id="location-enquiry"
      aria-labelledby="location-heading"
    >
      <div className="container location-grid">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="location-heading">{t.title}</h2>
          <a className="text-link" href="#contact">
            {t.action}
            <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="location-copy">
          <p>{t.intro}</p>
          {service.id !== 'apartment' && (
            <p>{localServiceAdvice[service.id][lang]}</p>
          )}
          {crossLink && linkedService && (
            <p>
              {crossLink[lang]}{' '}
              <Link className="text-link" to={servicePath(lang, crossLink.target)}>
                {linkedService.title[lang]}
              </Link>
              .
            </p>
          )}
          <p className="scope-note">{t.note}</p>
        </div>
      </div>
    </section>
  )
}
