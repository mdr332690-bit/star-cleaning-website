import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { NotFoundPage, notFoundCopy } from '../components/NotFoundPage'
import { languageFromPath } from '../data/servicePages'
import { isPrivateReviewSurface } from '../data/reviews'
import { consentPreferenceKey, consentPreferences, updateGoogleConsent } from '../data/gtm'

import { contactTrackingScript } from '../data/googleAds'
import '../styles.css'

export const Route = createRootRoute({
  notFoundComponent: NotFoundPage,
  beforeLoad: ({ location }) => ({
    lang: languageFromPath(location.pathname),
  }),
  head: ({ match }) => ({
    links: [
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '96x96',
        href: '/favicon.png',
      },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
    ],
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'theme-color',
        content: '#173e32',
      },
      {
        title: notFoundCopy[match.context.lang].title,
      },
      {
        name: 'description',
        content: notFoundCopy[match.context.lang].description,
      },
      {
        name: 'robots',
        content: 'noindex, follow',
      },
      {
        name: 'google-site-verification',
        content: 'ALebxPfh8LnFzxTkFWhMoSUsh_kvq1C4bRQ0bve2dqw',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname })
  const isArabic = languageFromPath(path) === 'ar'
  const allowTracking = !isPrivateReviewSurface(path)

  return (
    <html lang={isArabic ? 'ar' : 'en'} dir={isArabic ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        {/* Apply privacy controls before loading Google Tag Manager. */}
        {allowTracking && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', ${JSON.stringify(consentPreferences.rejected)});
  try {
    var choice = localStorage.getItem(${JSON.stringify(consentPreferenceKey)});
    var preferences = ${JSON.stringify(consentPreferences)};
    if (Object.hasOwn(preferences, choice)) {
      document.documentElement.setAttribute('data-cookie-choice-saved', '');
      gtag('consent', 'update', preferences[choice]);
    }
  } catch (_) {}
  gtag('policy', 'detect_user_provided_data', function() { return false; });
  gtag('set', {
    allow_enhanced_conversions: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ads_data_redaction: true
  });
  gtag('js', new Date());
  ${contactTrackingScript}`,
            }}
          />
        )}
        {allowTracking && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.fetchPriority='low';j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PL9T5ZPM');`,
            }}
          />
        )}
        {allowTracking && (
          <style>{'html[data-cookie-choice-saved] [data-cookie-initial] { display: none; }'}</style>
        )}
        <HeadContent />
      </head>
      <body>
        {allowTracking && (
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-PL9T5ZPM"
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        {allowTracking ? (
          <CookiePreferences isArabic={isArabic}>{children}</CookiePreferences>
        ) : children}
        <Scripts />
      </body>
    </html>
  )
}

function CookiePreferences({ children, isArabic }: {
  children: React.ReactNode
  isArabic: boolean
}) {
  // The head script hides the initial notice when a preference is saved.
  // Opening settings explicitly bypasses that first-visit visibility rule.
  const [open, setOpen] = useState<boolean | null>(null)
  const [analytics, setAnalytics] = useState(false)
  const [measurement, setMeasurement] = useState(false)
  const notice = useRef<HTMLDivElement>(null)
  const settingsButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open === true) notice.current?.focus({ preventScroll: true })
  }, [open])

  function openSettings() {
    try {
      const saved = localStorage.getItem(consentPreferenceKey)
      if (saved) {
        setAnalytics(saved === 'accepted' || saved === 'analytics' || saved === 'both')
        setMeasurement(saved === 'measurement' || saved === 'both')
      }
    } catch {
      // Keep this document's choice when storage is unavailable.
    }
    setOpen(true)
  }

  function choose(acceptSelected: boolean) {
    const allowAnalytics = acceptSelected && analytics
    const allowMeasurement = acceptSelected && measurement
    const preference = allowMeasurement
      ? allowAnalytics ? 'both' : 'measurement'
      : allowAnalytics ? 'analytics' : 'rejected'
    updateGoogleConsent(preference)
    try {
      localStorage.setItem(consentPreferenceKey, preference)
    } catch {
      // Choice still applies for the current document.
    }
    setAnalytics(allowAnalytics)
    setMeasurement(allowMeasurement)
    setOpen(false)
    if (open === true) settingsButton.current?.focus({ preventScroll: true })
  }
  // Keep the Arabic notice readable on the first paint with a device font.
  // A late Arabic webfont swap can repaint this fixed panel as the LCP element.
  const noticeFont = isArabic ? 'Tahoma, Arial, sans-serif' : undefined
  const buttonStyle = { padding: '10px 16px', border: '1px solid #173e32', borderRadius: 8, background: '#fff', color: '#173e32', cursor: 'pointer' }
  return (
    <>
      {/* Send the fixed first-visit notice before the marketing content so it
          can paint with the first frame even on long server-rendered pages. */}
      {open !== false && (
        <div ref={notice} tabIndex={-1} role="region" data-cookie-initial={open === null ? '' : undefined} aria-label={isArabic ? 'خيارات الخصوصية' : 'Privacy choices'}
          style={{ position: 'fixed', bottom: 'var(--cookie-panel-offset, 90px)', insetInlineStart: 12, insetInlineEnd: 'var(--cookie-panel-inline-end, 12px)', maxWidth: 440, maxHeight: 'calc(100dvh - var(--cookie-panel-offset, 90px) - 12px)', overflowY: 'auto', margin: '0 auto', zIndex: 10000, padding: 16, border: '1px solid #173e32', borderRadius: 12, background: '#fff', color: '#173e32', boxShadow: '0 4px 24px #0003', fontFamily: noticeFont, textAlign: 'center' }}>
          <strong>{isArabic ? 'تفضيلات الخصوصية' : 'Privacy preferences'}</strong>
          <p style={{ margin: 0, lineHeight: 1.6 }}>{isArabic ? 'الحجز والاتصال متاحان مهما كانت اختياراتك.' : 'You can book or contact us whatever you choose.'}</p>
          <div style={{ display: 'grid', gap: 4, textAlign: 'start', marginBlock: 8 }}>
            <label style={{ display: 'flex', alignItems: 'center', minHeight: 36, gap: 8 }}>
              <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
              {isArabic ? 'تحليل استخدام الموقع' : 'Website analytics'}
            </label>
            <label style={{ display: 'flex', alignItems: 'center', minHeight: 36, gap: 8 }}>
              <input type="checkbox" checked={measurement} onChange={(event) => setMeasurement(event.target.checked)} aria-describedby="ads-measurement-description" />
              {isArabic ? 'قياس أداء الإعلانات' : 'Advertising measurement'}
            </label>
            <p id="ads-measurement-description" style={{ margin: 0, fontSize: '0.875rem', lineHeight: 1.55 }}>
              {isArabic ? 'اسمح بحفظ معرّفات النقر على الإعلانات وباستخدام Google لهذه البيانات لقياس الحجوزات والاتصالات الناتجة عنها. يظل تخصيص الإعلانات متوقفاً.' : 'Allow ad click identifiers to be stored and used by Google to measure bookings and contacts from ads. Ad personalization stays off.'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" style={buttonStyle} onClick={() => choose(false)}>{isArabic ? 'رفض' : 'Reject'}</button>
            <button type="button" style={buttonStyle} onClick={() => choose(true)}>{isArabic ? 'حفظ الاختيارات' : 'Save choices'}</button>
          </div>
        </div>
      )}
      {children}
      <section
        aria-label={isArabic ? 'تفضيلات ملفات تعريف الارتباط' : 'Cookie preferences'}
        style={{ padding: '12px 16px 24px', textAlign: 'center', background: '#fff', color: '#173e32' }}
      >
        <button ref={settingsButton} type="button" style={buttonStyle} onClick={openSettings}>
          {isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie settings'}
        </button>
      </section>
    </>
  )
}
