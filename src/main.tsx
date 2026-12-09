import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './i18n'
import './index.css'
import CookieConsent from './components/CookieConsent.tsx'
import { initMetaPixel } from './lib/metaPixel.ts'
import { initGoogleTagManager, initWhatsAppTracking } from './lib/googleTagManager.ts'
import RouteRoot from './RouteRoot.tsx'
import { stripLang } from './lib/locale.ts'

// Em visitas com consentimento já salvo, inicia o Pixel antes da renderização.
// Na primeira visita, CookieConsent o inicia somente após o aceite.
initMetaPixel()
initGoogleTagManager()
initWhatsAppTracking()

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <RouteRoot />
    <CookieConsent />
  </StrictMode>
)

// Rotas pré-renderizadas chegam com o HTML pronto (data-ssr-path) e são
// hidratadas; as demais continuam no fluxo normal de SPA.
const ssrPath = container.dataset.ssrPath
const currentPath = stripLang(window.location.pathname.replace(/\/+$/, '') || '/')
if (ssrPath && ssrPath === currentPath && container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  if (container.firstElementChild) container.innerHTML = ''
  createRoot(container).render(app)
}
