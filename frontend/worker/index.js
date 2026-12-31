// Cloudflare Worker for bookmyfilm.de
//
// Runs only for movie pages (/movie/*, see "run_worker_first" in wrangler.jsonc).
// It takes the normal index.html and writes the movie's title, description and
// poster into the <head> before sending it. That way link previews on WhatsApp,
// Facebook, LinkedIn etc. show the movie, even though they don't run JavaScript.
// Every other request is served straight from the static assets.
// If the movie API is slow or fails, the page is sent unchanged, so the site
// never breaks because of this Worker.

const SITE_URL = 'https://bookmyfilm.de'
const CITY = 'München'
const API_TIMEOUT_MS = 3000

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const match = url.pathname.match(/^\/movie\/([^/]+)\/?$/)

    // Not a movie page: let the static assets answer as usual.
    if (!match) return env.ASSETS.fetch(request)

    // Load the shared app page (index.html).
    const page = await env.ASSETS.fetch(new Request(new URL('/', url), request))
    if (!page.ok) return page

    const slug = decodeSlug(match[1])
    const movie = slug && (await loadMovie(env, slug))
    if (!movie) return page

    const title = `${movie.title} – Spielzeiten in München | bookmyfilm`
    const description = movieDescription(movie)
    const canonical = `${SITE_URL}/movie/${encodeURIComponent(movie.slug || slug)}`
    const image = movie.poster_url || `${SITE_URL}/og-image-de-1200x630.png`

    const setContent = (value) => ({
      element(el) {
        el.setAttribute('content', value)
      },
    })

    return new HTMLRewriter()
      .on('title', {
        element(el) {
          el.setInnerContent(title)
        },
      })
      .on('meta[name="description"]', setContent(description))
      .on('meta[property="og:type"]', setContent('video.movie'))
      .on('meta[property="og:title"]', setContent(title))
      .on('meta[property="og:description"]', setContent(description))
      .on('meta[property="og:url"]', setContent(canonical))
      .on('meta[property="og:image"]', setContent(image))
      // The poster has a different size than the default share image.
      .on('meta[property="og:image:width"]', { element: (el) => el.remove() })
      .on('meta[property="og:image:height"]', { element: (el) => el.remove() })
      .on('meta[name="twitter:title"]', setContent(title))
      .on('meta[name="twitter:description"]', setContent(description))
      .on('meta[name="twitter:image"]', setContent(image))
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute('href', canonical)
        },
      })
      .transform(page)
  },
}

// A broken link such as /movie/%ff can't be decoded. Return null so the
// normal page is sent instead of an error.
function decodeSlug(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return null
  }
}

async function loadMovie(env, slug) {
  const apiBase = (env.API_BASE_URL || 'https://bookmyfilm.onrender.com/api').replace(/\/$/, '')
  const apiUrl = `${apiBase}/movies/${encodeURIComponent(slug)}?city=${encodeURIComponent(CITY)}`
  try {
    const res = await fetch(apiUrl, {
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      // Let Cloudflare cache the API answer for 10 minutes.
      cf: { cacheTtl: 600, cacheEverything: true },
    })
    if (!res.ok) return null
    const movie = await res.json()
    return movie && movie.title ? movie : null
  } catch {
    return null
  }
}

function movieDescription(movie) {
  if (movie.synopsis) {
    return shorten(`${movie.title}: Spielzeiten in München. ${movie.synopsis}`)
  }
  const start = movie.release_date
    ? `Ab ${new Date(`${movie.release_date}T12:00:00`).toLocaleDateString('de-DE')} im Kino. `
    : ''
  const genres = movie.genres ? `${movie.genres}. ` : ''
  return shorten(`${movie.title}: alle Spielzeiten und Kinos in München. ${start}${genres}`)
}

function shorten(text, max = 155) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')) + '…'
}
