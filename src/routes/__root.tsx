import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { NotFoundPage, notFoundCopy } from '../components/NotFoundPage'
import { languageFromPath } from '../data/servicePages'
import { isPrivateReviewSurface } from '../data/reviews'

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
  gtag('consent', 'default', {
    ad_storage: 'denied',
    analytics_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  try {
    var choice = localStorage.getItem('star-consent-v1');
    if (choice === 'accepted' || choice === 'rejected') {
      document.documentElement.setAttribute('data-cookie-choice-saved', '');
      var state = choice === 'accepted' ? 'granted' : 'denied';
      gtag('consent', 'update', {
        ad_storage: state, analytics_storage: state,
        ad_user_data: 'denied', ad_personalization: 'denied'
      });
    }
  } catch (_) {}
  gtag('policy', 'detect_user_provided_data', function() { return false; });
  gtag('set', {
    allow_enhanced_conversions: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ads_data_redaction: true
  });
  gtag('js', new Date());`,
            }}
          />
        )}
        {allowTracking && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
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
        {children}
        {allowTracking && <CookiePreferences isArabic={isArabic} />}
        <Scripts />
      </body>
    </html>
  )
}

function CookiePreferences({ isArabic }: { isArabic: boolean }) {
  const [ready, setReady] = useState(false)
  // Render the first-visit notice with the server HTML instead of inserting it
  // after hydration. The head script hides it early for returning visitors.
  const [open, setOpen] = useState(true)
  useEffect(() => {
    try {
      const choice = localStorage.getItem('star-consent-v1')
      setOpen(choice !== 'accepted' && choice !== 'rejected')
    } catch {
      setOpen(true)
    }
    setReady(true)
  }, [])
  function choose(accepted: boolean) {
    const state = accepted ? 'granted' : 'denied'
    // Use the existing Google command queue without changing its event-only TS type.
    function consentCommand(..._args: unknown[]) {
      ;(window.dataLayer ??= []).push(arguments)
    }
    consentCommand('consent', 'update', {
      ad_storage: state,
      analytics_storage: state,
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    try {
      localStorage.setItem('star-consent-v1', accepted ? 'accepted' : 'rejected')
    } catch {
      // Choice still applies for the current document.
    }
    setOpen(false)
  }
  // Keep the Arabic notice readable on the first paint with a device font.
  // A late Arabic webfont swap can repaint this fixed panel as the LCP element.
  const noticeFont = isArabic ? 'Tahoma, Arial, sans-serif' : undefined
  const buttonStyle = { padding: '10px 16px', border: '1px solid #173e32', borderRadius: 8, background: '#fff', color: '#173e32', cursor: 'pointer' }
  return (
    <section aria-label={isArabic ? 'تفضيلات ملفات تعريف الارتباط' : 'Cookie preferences'}
      style={{ padding: '12px 16px 24px', textAlign: 'center', background: '#fff', color: '#173e32' }}>
      <button type="button" style={buttonStyle} onClick={() => setOpen(true)}>
        {isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie settings'}
      </button>
      {open && (
        <div role="region" data-cookie-initial={!ready ? '' : undefined} aria-label={isArabic ? 'خيارات الخصوصية' : 'Privacy choices'}
          style={{ position: 'fixed', bottom: 'var(--cookie-panel-offset, 90px)', insetInlineStart: 12, insetInlineEnd: 'var(--cookie-panel-inline-end, 12px)', maxWidth: 440, margin: '0 auto', zIndex: 10000, padding: 16, border: '1px solid #173e32', borderRadius: 12, background: '#fff', color: '#173e32', boxShadow: '0 4px 24px #0003', fontFamily: noticeFont }}>
          <strong>{isArabic ? 'تفضيلات الخصوصية' : 'Privacy preferences'}</strong>
          <p style={isArabic ? { margin: 0, lineHeight: 1.6 } : undefined}>{isArabic ? 'نستخدم ملفات ارتباط اختيارية لتحليل استخدام الموقع وقياس أداء الإعلانات. يمكنك قبولها أو رفضها والحجز والاتصال في الحالتين.' : 'We use optional cookies to understand how the website is used and measure advertising performance. You can accept or reject them. Your choice does not affect booking or contacting us.'}</p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" style={buttonStyle} onClick={() => choose(false)}>{isArabic ? 'رفض' : 'Reject'}</button>
            <button type="button" style={buttonStyle} onClick={() => choose(true)}>{isArabic ? 'قبول' : 'Accept'}</button>
          </div>
        </div>
      )}
    </section>
  )
}
