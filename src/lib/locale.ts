/**
 * Idioma vem da URL (regra da fase 1 de SEO):
 *   "/"    e demais rotas sem prefixo → pt
 *   "/en" + "/en/..."                 → en
 *   "/es" + "/es/..."                 → es
 */
export type Lang = 'pt' | 'en' | 'es'

export function langFromPath(pathname: string): Lang {
  if (/^\/en(\/|$)/.test(pathname)) return 'en'
  if (/^\/es(\/|$)/.test(pathname)) return 'es'
  return 'pt'
}

/** Remove o prefixo de idioma: "/en/agencia" → "/agencia", "/es" → "/". */
export function stripLang(pathname: string): string {
  const s = pathname.replace(/^\/(en|es)(?=\/|$)/, '')
  return s === '' ? '/' : s
}

/** Monta a URL do caminho no idioma pedido: ("/diagnostico", "en") → "/en/diagnostico". */
export function withLang(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : path
  return lang === 'pt' ? clean || '/' : `/${lang}${clean}`
}

export function htmlLang(lang: Lang): string {
  return lang === 'pt' ? 'pt-BR' : lang
}
