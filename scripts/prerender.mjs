// Pré-render (SSG): grava o HTML pronto de cada rota em dist/,
// para o texto existir sem JavaScript (Google, Bing, prévia de link).
// Roda depois de "vite build" + "vite build --ssr" (ver package.json).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE = 'https://www.arkaisolutions.com.br'
const ROUTES = ['/', '/en', '/es', '/agencia', '/diagnostico', '/privacidade', '/termos']
const HOME = new Set(['/', '/en', '/es'])

const template = readFileSync(join(dist, 'index.html'), 'utf-8')
if (!template.includes('<div id="root"></div>')) {
  console.error('dist/index.html já foi pré-renderizado. Rode "npm run build" completo (o vite build regenera o template).')
  process.exit(1)
}
const { render, knowledgeRoutes } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)
ROUTES.push(...knowledgeRoutes)

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

let falhas = 0
for (const route of ROUTES) {
  try {
    const { html, lang, path, title, description, faq, jsonLd } = await render(route)
    const canonical = route === '/' ? `${SITE}/` : `${SITE}${route}`
    let page = template

    page = page.replace(
      '<div id="root"></div>',
      `<div id="root" data-ssr-path="${escAttr(path)}">${html}</div>`,
    )
    page = page.replace(/<html lang="[^"]*">/, `<html lang="${lang === 'pt' ? 'pt-BR' : lang}">`)
    page = page.replace(/<title>[^<]*<\/title>/, `<title>${escText(title)}</title>`)
    page = page.replace(/(name="description"\s+content=")[^"]*(")/s, `$1${escAttr(description)}$2`)
    page = page.replace(/(property="og:title" content=")[^"]*(")/, `$1${escAttr(title)}$2`)
    page = page.replace(/(property="og:description"\s+content=")[^"]*(")/s, `$1${escAttr(description)}$2`)
    page = page.replace(/(property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
    page = page.replace(/(name="twitter:title" content=")[^"]*(")/, `$1${escAttr(title)}$2`)
    page = page.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)

    // hreflang recíproco só na home, que existe nos três idiomas.
    if (HOME.has(route)) {
      const alt = [
        `<link rel="alternate" hreflang="pt-BR" href="${SITE}/" />`,
        `<link rel="alternate" hreflang="en" href="${SITE}/en" />`,
        `<link rel="alternate" hreflang="es" href="${SITE}/es" />`,
        `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
      ].join('\n    ')
      page = page.replace('</head>', `    ${alt}\n  </head>`)
    }

    // FAQPage igual ao FAQ visível da home.
    if (faq && faq.length) {
      const data = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
      const json = JSON.stringify(data).replace(/</g, '\\u003c')
      page = page.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`)
    }

    if (jsonLd) {
      const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c')
      page = page.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`)
    }

    const out = route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html')
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, page)
    console.log(`prerender ok: ${route} -> ${out.replace(root, '.')} (${page.length} bytes)`)
  } catch (err) {
    falhas++
    console.warn(`prerender FALHOU em ${route}: ${err && err.message ? err.message : err}`)
  }
}

if (falhas) {
  console.warn(`prerender terminou com ${falhas} falha(s); as rotas que falharam continuam como SPA.`)
  process.exitCode = 1
}
