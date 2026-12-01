import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { ServicePage } from '../components/ServicePage'
import { findServicePage } from '../data/servicePages'
import { createSeoHead } from '../data/seo'

export const Route = createFileRoute('/services/$service')({
  beforeLoad: ({ params, location }) => {
    // A copied House Cleaning URL can end with an invisible word joiner (U+2060).
    if (params.service === 'house-cleaning\u2060') {
      throw redirect({
        href: `/services/house-cleaning${location.searchStr}${location.hash ? `#${location.hash}` : ''}`,
        statusCode: 301,
      })
    }
    const service = findServicePage(params.service)
    if (!service || service.id === 'diwaniya') throw notFound()
    return { service }
  },
  head: ({ params }) => {
    const service = findServicePage(params.service)
    return service && service.id !== 'diwaniya' ? createSeoHead('en', service) : {}
  },
  component: Page,
})

function Page() {
  const { service } = Route.useRouteContext()
  return <ServicePage lang="en" service={service} />
}
