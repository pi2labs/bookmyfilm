// Writes dist/sitemap.xml after `vite build`.
// Lists the fixed pages plus one page per movie from the API.
// If the API can't be reached, the sitemap still gets the fixed pages,
// so the build never fails because of this step.
import { writeFile } from 'node:fs/promises'

const SITE = 'https://bookmyfilm.de'
const API = process.env.VITE_API_BASE_URL || 'https://bookmyfilm.onrender.com/api'
const CITY = 'München'
const today = new Date().toISOString().slice(0, 10)

const pages = [
  { loc: '/', changefreq: 'daily', priority: '1.0' },
  { loc: '/impressum', changefreq: 'yearly', priority: '0.2' },
  { loc: '/datenschutz', changefreq: 'yearly', priority: '0.2' },
]

async function fetchMovies() {
  try {
    const res = await fetch(`${API}/movies?city=${encodeURIComponent(CITY)}`, {
      signal: AbortSignal.timeout(20000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const movies = await res.json()
    return movies.filter((m) => m && m.slug)
  } catch (err) {
    console.warn(`[sitemap] Movies not added (${err.message}). Writing fixed pages only.`)
    return []
  }
}

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

const movies = await fetchMovies()
for (const m of movies) {
  pages.push({ loc: `/movie/${encodeURIComponent(m.slug)}`, changefreq: 'daily', priority: '0.8' })
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${escape(SITE + p.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`

await writeFile(new URL('../dist/sitemap.xml', import.meta.url), xml)
console.log(`[sitemap] Wrote dist/sitemap.xml with ${pages.length} URLs.`)
