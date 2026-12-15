import { StrictMode, Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import i18n from './i18n'
import RouteRootStatic from './RouteRootStatic'
import CookieConsent from './components/CookieConsent'
import { getArkaiFaqItems } from './components/ArkaiProofFaq'
import { langFromPath, stripLang } from './lib/locale'
import {
  findKnowledge,
  knowledge,
  knowledgeTitle,
  KNOWLEDGE_INDEX_DESC,
  KNOWLEDGE_INDEX_PATH,
  KNOWLEDGE_INDEX_TITLE,
} from './content/knowledge'

const SITE = 'https://www.arkaisolutions.com.br'

/** Rotas de conteúdo (só PT) para o pré-render e o sitemap. */
export const knowledgeRoutes = [KNOWLEDGE_INDEX_PATH, ...knowledge.map((k) => k.path)]

export interface Prerendered {
  html: string
  lang: 'pt' | 'en' | 'es'
  path: string
  title: string
  description: string
  faq: { question: string; answer: string }[] | null
  /** JSON-LD extra da rota (páginas de conteúdo). */
  jsonLd: object | null
}

/**
 * Renderiza uma rota para o pré-render (scripts/prerender.mjs).
 * Devolve o HTML do conteúdo e os metadados daquela rota/idioma.
 */
export async function render(url: string): Promise<Prerendered> {
  const lang = langFromPath(url)
  await i18n.changeLanguage(lang)

  // O mesmo Suspense do RouteRoot do cliente: a estrutura precisa bater
  // para a hidratação não descartar o HTML pré-renderizado.
  const html = renderToString(
    <StrictMode>
      <Suspense
        fallback={
          <div className="grid min-h-screen place-items-center bg-bg text-sm text-muted" role="status">
            Carregando…
          </div>
        }
      >
        <RouteRootStatic url={url} />
      </Suspense>
      <CookieConsent />
    </StrictMode>,
  )

  const t = i18n.getFixedT(lang)
  const path = stripLang(url.replace(/\/+$/, '') || '/')

  let title = t('oferta.metaTitle')
  let description = t('oferta.metaDesc')
  if (path === '/agencia') {
    title = t('seo.agenciaTitle')
    description = t('seo.agenciaDesc')
  } else if (path === '/diagnostico') {
    title = t('diagPage.metaTitle')
    description = t('seo.diagDesc')
  } else if (path === '/privacidade') {
    title = 'Política de Privacidade · Arkai Solutions'
    description = 'Como a Arkai Solutions coleta, usa e protege os dados enviados pelo site.'
  } else if (path === '/termos') {
    title = 'Termos de Uso · Arkai Solutions'
    description = 'Termos de uso do site e dos serviços da Arkai Solutions.'
  }

  let jsonLd: object | null = null
  const entry = findKnowledge(path)
  if (path === KNOWLEDGE_INDEX_PATH) {
    title = KNOWLEDGE_INDEX_TITLE
    description = KNOWLEDGE_INDEX_DESC
  } else if (entry) {
    title = knowledgeTitle(entry)
    description = entry.description
    const url = `${SITE}${entry.path}`
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: entry.title,
          description: entry.description,
          inLanguage: 'pt-BR',
          dateModified: entry.updated,
          mainEntityOfPage: url,
          author: { '@id': `${SITE}/#org` },
          publisher: { '@id': `${SITE}/#org` },
        },
        {
          '@type': 'Organization',
          '@id': `${SITE}/#org`,
          name: 'Arkai Solutions',
          url: SITE,
          logo: `${SITE}/logo.png`,
          sameAs: ['https://www.instagram.com/arkai_solutions/'],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Arkai Solutions', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Conteúdos', item: `${SITE}${KNOWLEDGE_INDEX_PATH}` },
            { '@type': 'ListItem', position: 3, name: entry.title, item: url },
          ],
        },
      ],
    }
  }

  return {
    html,
    lang,
    path,
    title,
    description,
    faq: path === '/' ? getArkaiFaqItems(lang) : null,
    jsonLd,
  }
}
