import { ref } from 'vue'

const CONSENT_KEY = 'cookie-consent'

export function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY)
  } catch {
    return null
  }
}

// Whether the cookie banner is showing. It opens on the first visit,
// and again when someone clicks "Cookie-Einstellungen" in the footer.
export const cookieBannerOpen = ref(getConsent() === null)

export function openCookieSettings() {
  cookieBannerOpen.value = true
}

// Removes the Google Analytics cookies (_ga, _ga_<id>) after consent is withdrawn.
function deleteAnalyticsCookies() {
  const host = window.location.hostname
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`]
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim()
    if (!name.startsWith('_ga')) return
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`
    })
  })
}

export function setConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    // Storage unavailable: the choice only applies to this visit.
  }
  cookieBannerOpen.value = false
  if (value === 'accepted') {
    window.loadGoogleTag?.()
  } else {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    deleteAnalyticsCookies()
  }
}

export function track(event, params = {}) {
  if (getConsent() !== 'accepted') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
}
