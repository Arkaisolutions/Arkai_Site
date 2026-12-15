import App from './App'
import DiagnosticoPage from './pages/DiagnosticoPage'
import OfertaPage from './pages/OfertaPage'
import ThankYouPage from './pages/ThankYouPage'
import LegalPage from './pages/LegalPage'
import KnowledgePage from './pages/KnowledgePage'
import { stripLang } from './lib/locale'

/**
 * Versão do RouteRoot para o pré-render (sem lazy/Suspense): o servidor
 * importa as páginas estaticamente e devolve o HTML pronto de cada rota.
 * O idioma é definido antes do render por src/entry-server.tsx.
 */
export default function RouteRootStatic({ url }: { url: string }) {
  const path = stripLang(url.replace(/\/+$/, '') || '/')
  if (path === '/diagnostico' || path === '/audit') return <DiagnosticoPage />
  if (path === '/diagnostico/obrigado' || path === '/audit/thank-you') return <ThankYouPage />
  if (path === '/privacidade') return <LegalPage kind="privacy" />
  if (path === '/termos') return <LegalPage kind="terms" />
  if (path === '/conhecimento' || path.startsWith('/conhecimento/') || path.startsWith('/segmentos/')) return <KnowledgePage path={path} />
  if (path === '/agencia' || path === '/agency' || path === '/servicos') return <App />
  return <OfertaPage />
}
