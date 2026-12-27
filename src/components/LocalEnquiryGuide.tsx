import { neighbourhoods } from '../data/neighbourhoods'
import { Link } from '@tanstack/react-router'
import type { Language } from '../data/content'
import {
  localEnquiryCopy,
  localServiceAdvice,
  serviceGuideLinks,
  ruralServiceGuideLinks,
} from '../data/localSeo'
import { findServicePage, servicePath, type ServicePageData } from '../data/servicePages'
import { propertyServiceAreas } from '../data/propertyCleaning'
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
  const area = neighbourhoods.find((item) => item.service === service.page.slug)
  const hasCoverage = 'coverage' in service
  const links = [serviceGuideLinks[service.id], ruralServiceGuideLinks[service.id]]
  return (
    <section
      className="section location-section"
      id="location-enquiry"
      aria-labelledby="location-heading"
    >
      <div className="container location-grid">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="location-heading">{hasCoverage ? service.coverage.heading[lang] : t.title}</h2>
          <a className="text-link" href="#contact">
            {t.action}
            <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="location-copy">
          {hasCoverage ? (
            propertyServiceAreas.map(({ id, name }) => (
              <div className="property-coverage-area" key={id}>
                <h3>{name[lang]}</h3>
                <p>{service.coverage[id][lang]}</p>
              </div>
            ))
          ) : (
            <>
              <p>{t.intro}</p>
              {service.id !== 'apartment' && <p>{localServiceAdvice[service.id][lang]}</p>}
            </>
          )}
          {area && (
            <div className="property-coverage-area">
              <h3>{area[lang].title}</h3>
              <p>{area[lang].advice}</p>
              <p>
                {area[lang].next}{' '}
                <Link className="text-link" to={servicePath(lang, area.related)}>
                  {area[lang].label}
                </Link>
              </p>
            </div>
          )}
          {links.map((link) => {
            const destination = link && findServicePage(link.target)
            if (!link || !destination) return null
            return (
              <p key={link.target}>
                {link[lang]}{' '}
                <Link className="text-link" to={servicePath(lang, link.target)}>
                  {destination.title[lang]}
                </Link>
                .
              </p>
            )
          })}
          <p className="scope-note">{t.note}</p>
        </div>
      </div>
    </section>
  )
}
