import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { StrictMode } from 'react'
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getRouter } from '../router'
import { bookingCopy, kuwaitNow } from '../data/booking'
import { copy } from '../data/content'
import { site } from '../data/site'
import { ContactActions, ContactNumber } from './SiteUI'
import { apartmentCopy } from '../data/apartmentCleaning'
import { propertyBookLabel, propertyCleaningServices } from '../data/propertyCleaning'
import { expectedLandingContact } from '../test/landingContacts'

const phoneConversion = [
  'event',
  'conversion',
  {
    send_to: 'AW-18535502279/1InDCOPy0McdEMejtYZF',
    value: 1,
    currency: 'USD',
  },
]
const sitemap = readFileSync(
  resolve(process.cwd(), 'public/sitemap.xml'),
  'utf8',
)
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname)
  .filter((path) => !path.endsWith('/review'))
const cases = paths.flatMap((path) =>
  [390, 1440].map((width) => ({ path, width })),
)

beforeEach(() => {
  vi.stubGlobal('gtag', vi.fn())
  vi.stubGlobal('dataLayer', [])
  vi.stubGlobal('open', vi.fn().mockReturnValue(null))
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(() => Promise.resolve(new Response('Received'))),
  )
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  // jsdom lacks the native dialog methods; emulate opening/closing only.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function clickWithoutNavigation(link: Element) {
  link.addEventListener('click', (event) => event.preventDefault(), {
    once: true,
  })
  fireEvent.click(link.querySelector('svg, bdi') ?? link)
}

function fillAndSubmit(form: HTMLFormElement, service = 'Office Cleaning') {
  for (const [name, value] of Object.entries({
    fullName: 'Private Test Customer',
    mobile: '00000000',
    whatsappNumber: '11111111',
    service,
    area: 'Test Area',
    preferredDate: kuwaitNow(new Date(Date.now() + 86400000)).date,
    preferredTime: '14:30',
    message:
      'Private message and private@example.test must never reach Google.',
  })) {
    fireEvent.change(form.querySelector(`[name="${name}"]`)!, {
      target: { value },
    })
  }
  fireEvent.submit(form)
}

async function renderPage(path: string) {
  const router = getRouter()
  router.update({
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  await router.load()
  const view = render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
  await screen.findByRole('heading', { level: 1 })
  return { ...view, router }
}

describe('Homepage contact actions', () => {
  it.each([
    { path: '/', lang: 'en', quoteLabel: 'Request a Quote' },
    { path: '/ar', lang: 'ar', quoteLabel: 'اطلب عرض سعر' },
  ] as const)('separates calls, chats and quote requests on $path', async ({
    path,
    lang,
    quoteLabel,
  }) => {
    const { container } = await renderPage(path)
    const labels = copy[lang]
    const header = within(container.querySelector<HTMLElement>('.site-header')!)
    const hero = within(container.querySelector<HTMLElement>('.hero')!)
    const floating = within(
      container.querySelector<HTMLElement>('.floating-contact')!,
    )

    async function expectQuoteDialog(trigger: HTMLElement) {
      expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
      fireEvent.click(trigger)
      const dialog = within(await screen.findByRole('dialog'))
      await dialog.findByRole('form')
      fireEvent.click(dialog.getByRole('button', { name: labels.close }))
      expect(screen.queryByRole('dialog')).toBeNull()
    }

    function expectDirectChat(link: HTMLElement) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/96550258260\?text=.+/)
      expect(link.getAttribute('target')).toBe('_blank')
      clickWithoutNavigation(link)
      expect(screen.queryByRole('dialog')).toBeNull()
    }

    for (const scope of [header, hero, floating]) {
      await expectQuoteDialog(scope.getByRole('button', { name: quoteLabel }))
    }
    expectDirectChat(header.getByRole('link', { name: labels.whatsapp }))
    expectDirectChat(hero.getByRole('link', { name: labels.whatsapp }))
    expectDirectChat(
      floating.getByRole('link', { name: bookingCopy[lang].whatsapp }),
    )

    const openMenu = () => {
      fireEvent.click(header.getByRole('button', { name: labels.menu }))
      return within(header.getByRole('navigation', { name: labels.menu }))
    }
    expectDirectChat(openMenu().getByRole('link', { name: labels.whatsapp }))
    expect(header.queryByRole('navigation', { name: labels.menu })).toBeNull()
    await expectQuoteDialog(openMenu().getByRole('button', { name: quoteLabel }))
    expect(header.queryByRole('navigation', { name: labels.menu })).toBeNull()

    for (const number of screen.getAllByText(site.phoneDisplay)) {
      expect(number.closest('a')?.getAttribute('href')).toBe('tel:+96550258260')
    }
    for (const call of screen.getAllByRole('link', { name: labels.callNow })) {
      expect(call.getAttribute('href')).toBe('tel:+96550258260')
    }
    expect(screen.queryByRole('button', { name: /WhatsApp|واتساب/i })).toBeNull()
    expect(window.gtag).not.toHaveBeenCalled()
  })
})

describe('Google Ads lead conversions with mocked browser services', () => {
  it.each(['en', 'ar'] as const)(
    'keeps the %s apartment quote and direct chat distinct',
    async (lang) => {
      const { container } = await renderPage(
        `${lang === 'ar' ? '/ar' : ''}/services/apartment-cleaning`,
      )
      const labels = copy[lang]
      const hero = within(
        container.querySelector<HTMLElement>('.service-intro')!,
      )
      const chat = hero.getByRole('link', { name: labels.whatsapp })
      const url = new URL(chat.getAttribute('href')!)
      expect(url.origin).toBe('https://wa.me')
      expect(url.pathname).toBe('/96551465600')
      expect(url.searchParams.get('text')).toBe(
        apartmentCopy[lang].whatsappMessage,
      )
      expect(chat.getAttribute('target')).toBe('_blank')
      clickWithoutNavigation(chat)
      expect(screen.queryByRole('dialog')).toBeNull()

      fireEvent.click(hero.getByRole('button', { name: labels.requestQuote }))
      const dialog = within(await screen.findByRole('dialog'))
      const form = (await dialog.findByRole('form', {
        name: bookingCopy[lang].formTitle,
      })) as HTMLFormElement
      expect(new FormData(form).get('service')).toBe('Apartment Cleaning')
      const summary = dialog.getByText(bookingCopy[lang].alternate)
      const draft = summary.closest('details')!
      fireEvent.click(summary)
      expect(draft.querySelector('select')?.value).toBe('apartment')
      expect(draft.querySelector('textarea')?.value).toContain(
        lang === 'en' ? 'Apartment Cleaning' : 'تنظيف الشقق',
      )
      expect(window.gtag).not.toHaveBeenCalled()
    },
  )

  it.each(propertyCleaningServices.flatMap((service) =>
    (['en', 'ar'] as const).map((lang) => ({ service, lang })),
  ))('retains the selected $service.id in $lang booking and WhatsApp', async ({ service, lang }) => {
    const prefix = lang === 'ar' ? '/ar' : ''
    const path = `${prefix}/services/${service.page.slug}`
    const { container } = await renderPage(path)
    const hero = within(container.querySelector<HTMLElement>('.service-intro')!)
    const chat = hero.getByRole('link', { name: copy[lang].whatsapp })
    const chatUrl = new URL(chat.getAttribute('href')!)
    expect(chatUrl.origin + chatUrl.pathname).toBe('https://wa.me/96550258260')
    expect(chatUrl.searchParams.get('text')).toBe(service.whatsappMessage[lang])
    clickWithoutNavigation(chat)
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(hero.getByRole('button', { name: propertyBookLabel[lang] }))
    const dialog = within(await screen.findByRole('dialog'))
    const form = (await dialog.findByRole('form')) as HTMLFormElement
    expect(new FormData(form).get('service')).toBe(service.title.en)
    const draft = dialog.getByText(bookingCopy[lang].alternate).closest('details')!
    expect(draft.querySelector('select')?.value).toBe(service.id)
    expect(draft.querySelector('textarea')?.value).toContain(service.title[lang])

    fillAndSubmit(form, service.title.en)
    await vi.waitFor(() => {
      expect(window.dataLayer).toContainEqual({ event: 'booking_success' })
    })
    expect(window.fetch).toHaveBeenCalledOnce()
    const [url, options] = vi.mocked(window.fetch).mock.calls[0]
    expect(url).toBe('/__forms.html')
    const body = new URLSearchParams(String(options?.body))
    expect(body.get('service')).toBe(service.title.en)
    expect(body.get('language')).toBe(lang)
    expect(window.gtag).not.toHaveBeenCalled()

    fireEvent.click(dialog.getByRole('button', { name: copy[lang].close }))
    fireEvent.click(container.querySelector('.language-button')!)
    await screen.findByRole('heading', { level: 1, name: service.page.heading[lang === 'en' ? 'ar' : 'en'] })
  })

  it.each(cases)(
    'tracks telephone links but not booking submissions on $path at $width px',
    async ({ path, width }) => {
      vi.stubGlobal('innerWidth', width)
      const lang = path.startsWith('/ar') ? 'ar' : 'en'
      const expected = expectedLandingContact(path)
      const { container } = await renderPage(path)
      const inline = container.querySelector<HTMLFormElement>('form')
      expect(window.gtag).not.toHaveBeenCalled()
      expect(container.querySelector('.site')?.getAttribute('lang')).toBe(lang)
      expect(container.querySelector('.site')?.getAttribute('dir')).toBe(
        lang === 'ar' ? 'rtl' : 'ltr',
      )

      const phones = container.querySelectorAll('a[href^="tel:"]')
      const isApartment = path.endsWith('/apartment-cleaning')
      const isDiwaniya = path.endsWith('/diwaniya-cleaning')
      const isProperty = /\/(jakhour|farmhouse)-cleaning$/.test(path)
      const expectedPhones = isApartment ? 2 : isDiwaniya ? 4 : isProperty ? 6 : 5
      expect(phones).toHaveLength(inline ? 6 : expectedPhones)
      for (const link of phones) {
        expect(link.getAttribute('href')).toBe(`tel:${expected.phone}`)
        clickWithoutNavigation(link)
      }
      expect(vi.mocked(window.gtag!).mock.calls).toEqual(
        Array.from(phones, () => phoneConversion),
      )
      vi.mocked(window.gtag!).mockClear()
      const whatsAppLinks = container.querySelectorAll(
        'a[href^="https://wa.me/"]',
      )
      expect(whatsAppLinks.length).toBeGreaterThan(0)
      for (const link of whatsAppLinks) {
        expect(new URL(link.getAttribute('href')!).pathname).toBe(expected.whatsappPath)
        clickWithoutNavigation(link)
      }
      expect(container.querySelector('.header-contact bdi')?.textContent).toBe(expected.display)
      expect(window.gtag).not.toHaveBeenCalled()
      expect(window.dataLayer).toEqual([])

      // Homepages have an inline form as well as the shared booking dialog.
      let bookingTrigger = container.querySelector('.header-book')!
      if (inline) {
        const floaters =
          container.querySelectorAll<HTMLElement>('.floating-contact')
        expect(floaters).toHaveLength(1)
        const actions = within(floaters[0])
        const booking = actions.getByRole('button', {
          name: copy[lang].requestQuote,
        })
        const whatsapp = actions.getByRole('link', {
          name: bookingCopy[lang].whatsapp,
        })
        const email = actions.getByRole('link', { name: copy[lang].emailLabel })
        expect([...floaters[0].children]).toEqual([booking, whatsapp, email])
        expect(booking.getAttribute('aria-haspopup')).toBe('dialog')
        expect(whatsapp.getAttribute('href')).toBe(
          whatsAppLinks[0].getAttribute('href'),
        )
        expect(whatsapp.getAttribute('target')).toBe('_blank')
        const footerEmail = within(screen.getByRole('contentinfo')).getByRole(
          'link',
          { name: 'mdr332690@gmail.com' },
        )
        expect(footerEmail.querySelector('bdi')?.dir).toBe('ltr')
        for (const link of [email, footerEmail]) {
          expect(link.getAttribute('href')).toBe('mailto:mdr332690@gmail.com')
          clickWithoutNavigation(link)
        }
        expect(window.gtag).not.toHaveBeenCalled()
        bookingTrigger = booking

        fillAndSubmit(inline)
        await screen.findByText(bookingCopy[lang].successTitle)
        expect(new URL(vi.mocked(window.open).mock.lastCall![0]!).pathname).toBe(expected.whatsappPath)
        expect(window.gtag).not.toHaveBeenCalled()
      } else {
        expect(container.querySelector(`footer a[href="${path}#contact"]`)).not.toBeNull()
      }

      fireEvent.click(bookingTrigger)
      const dialog = await screen.findByRole('dialog')
      const form = (await within(dialog).findByRole('form')) as HTMLFormElement
      const draft = dialog.querySelector('.whatsapp-draft')!
      const draftMessage = draft.querySelector('textarea')!
      const draftButton = draft.querySelector('button.booking-action')!
      fireEvent.click(draftButton)
      const draftUrl = new URL(vi.mocked(window.open).mock.lastCall![0]!)
      expect(draftUrl.pathname).toBe(expected.whatsappPath)
      expect(draftUrl.searchParams.get('text')).toBe(draftMessage.value)
      if (path.endsWith('/carpet-cleaning')) {
        expect(draft.querySelector('select')?.value).toBe('carpet')
        expect(draftMessage.value).toContain(lang === 'ar' ? 'تنظيف السجاد' : 'Carpet Cleaning')
      }
      if (isDiwaniya) {
        expect(form.querySelector<HTMLSelectElement>('select[name="service"]')?.value)
          .toBe('Diwaniya Cleaning')
        expect(draft.querySelector('select')?.value).toBe('diwaniya')
        expect(draft.querySelector('textarea')?.value).toContain(
          lang === 'ar' ? 'خدمة تنظيف الديوانيات' : 'in Diwaniya Cleaning.',
        )
      }
      expect(window.gtag).not.toHaveBeenCalled()
      fillAndSubmit(form)
      await within(dialog).findByText(bookingCopy[lang].successTitle)
      const openedUrl = vi.mocked(window.open).mock.lastCall![0]!
      expect(new URL(openedUrl).pathname).toBe(expected.whatsappPath)
      expect(window.gtag).not.toHaveBeenCalled()

      // The follow-up action opens the same draft without exposing it as a link.
      const followUp = within(dialog).getByRole('button', { name: bookingCopy[lang].openWhatsApp })
      expect(followUp.hasAttribute('href')).toBe(false)
      fireEvent.click(followUp)
      expect(vi.mocked(window.open).mock.lastCall![0]).toBe(openedUrl)
      fireEvent.click(
        within(dialog).getByRole('button', { name: bookingCopy[lang].another }),
      )
      expect(window.gtag).not.toHaveBeenCalled()
    },
  )

  it.each(['en', 'ar'] as const)('switches recipients across client navigation in %s', async (lang) => {
    const prefix = lang === 'ar' ? '/ar' : ''
    const route = `${prefix}/services/$service` as const
    const start = `${prefix}/services/sofa-cleaning`
    const { router, container } = await renderPage(start)
    fireEvent.click(container.querySelector('.header-book')!)
    await within(await screen.findByRole('dialog')).findByRole('form')

    for (const service of ['house-cleaning', 'farmhouse-cleaning', 'sofa-cleaning']) {
      await act(() => router.navigate({ to: route, params: { service } }))
      const expected = expectedLandingContact(`${prefix}/services/${service}`)
      expect(container.querySelector('.header-contact a[href^="tel:"]')?.getAttribute('href')).toBe(`tel:${expected.phone}`)
      expect(screen.queryByRole('dialog')).toBeNull()
      fireEvent.click(container.querySelector('.header-book')!)
      const dialog = await screen.findByRole('dialog')
      await within(dialog).findByRole('form')
      fireEvent.click(dialog.querySelector('.whatsapp-draft button.booking-action')!)
      expect(new URL(vi.mocked(window.open).mock.lastCall![0]!).pathname).toBe(expected.whatsappPath)
    }

    await act(() => router.navigate({ to: lang === 'ar' ? '/ar' : '/' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(container.querySelector('.header-contact a[href^="tel:"]')?.getAttribute('href')).toBe('tel:+96550258260')
  })

  it.each(['missing', 'throwing'])(
    'keeps telephone links usable when the Google tag is %s',
    (failure) => {
      vi.stubGlobal(
        'gtag',
        failure === 'missing'
          ? undefined
          : vi.fn(() => {
              throw new Error('Tracking blocked')
            }),
      )
      const { container } = render(
        <>
          <ContactActions lang="ar" />
          <ContactNumber />
        </>,
      )
      for (const link of container.querySelectorAll('a[href^="tel:"]')) {
        expect(link.getAttribute('href')).toBe('tel:+96550258260')
        const event = new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
        })
        // Observe cancellation before preventing jsdom's unsupported navigation.
        let cancelled = true
        const observe = (click: MouseEvent) => {
          cancelled = click.defaultPrevented
          click.preventDefault()
        }
        document.addEventListener('click', observe, { once: true })
        expect(() => link.dispatchEvent(event)).not.toThrow()
        expect(cancelled).toBe(false)
      }
    },
  )
})
