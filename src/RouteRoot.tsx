import { lazy, Suspense, useEffect } from 'react'
import i18n from './i18n'
import { htmlLang, langFromPath, stripLang, withLang } from './lib/locale'

const App = lazy(() => import('./App.tsx'))
const DiagnosticoPage = lazy(() => import('./pages/DiagnosticoPage.tsx'))
const OfertaPage = lazy(() => import('./pages/OfertaPage.tsx'))
const ThankYouPage = lazy(() => import('./pages/ThankYouPage.tsx'))
const LegalPage = lazy(() => import('./pages/LegalPage.tsx'))
const KnowledgePage = lazy(() => import('./pages/KnowledgePage.tsx'))

/**
 * Router minimalista, baseado em window.location.pathname.
 * O idioma vem do prefixo da URL (/, /en, /es); o restante do caminho
 * decide a página. O rewrite da Vercel serve o HTML nas rotas conhecidas.
 */
function pickRoot(path: string) {
  if (path === '/diagnostico' || path === '/audit') return <DiagnosticoPage />
  if (path === '/diagnostico/obrigado' || path === '/audit/thank-you') return <ThankYouPage />
  if (path === '/privacidade') return <LegalPage kind="privacy" />
  if (path === '/termos') return <LegalPage kind="terms" />
  if (path === '/conhecimento' || path.startsWith('/conhecimento/') || path.startsWith('/segmentos/')) return <KnowledgePage path={path} />
  if (path === '/') return <OfertaPage />
  if (path === '/agencia' || path === '/agency' || path === '/servicos') return <App />
  if (path === '/vagas' || path === '/oferta' || path === '/offer') return <OfertaPage />
  return <OfertaPage />
}

export default function RouteRoot() {
  const pathname = window.location.pathname
  const lang = langFromPath(pathname)
  const path = stripLang(pathname.replace(/\/+$/, '') || '/')

  useEffect(() => {
    if (i18n.language !== lang) void i18n.changeLanguage(lang)
    document.documentElement.lang = htmlLang(lang)
  }, [lang])

  // Em /en e /es, links internos escritos como "/rota" seguem no mesmo idioma.
  useEffect(() => {
    if (lang === 'pt') return
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target as Element | null
      const anchor = target?.closest?.('a')
      if (!anchor || anchor.target === '_blank') return
      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//')) return
      if (/^\/(en|es)(\/|$|[#?])/.test(href)) return
      event.preventDefault()
      window.location.href = withLang(stripLang(href), lang)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lang])

  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-bg text-sm text-muted" role="status">Carregando…</div>}>
      {pickRoot(path)}
    </Suspense>
  )
}
