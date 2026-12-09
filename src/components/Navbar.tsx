import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { IconClose, IconGlobe, IconMenu } from './icons'
import { stripLang, withLang, type Lang } from '../lib/locale'

// Links absolutos para a página institucional. Funcionam de qualquer rota.
const baseLinks = [
  { href: '/agencia#services', key: 'nav.services' },
  { href: '/agencia#process', key: 'nav.process' },
  { href: '/agencia#work', key: 'nav.work' },
  { href: '/agencia#pricing', key: 'nav.pricing' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const currentPath =
    typeof window === 'undefined'
      ? '/'
      : stripLang(window.location.pathname.replace(/\/+$/, '') || '/')
  const offerPaths = ['/', '/vagas', '/oferta', '/offer']
  const faqHref = offerPaths.includes(currentPath) ? '/#faq' : '/agencia#faq'
  const links = [...baseLinks, { href: faqHref, key: 'nav.faq' }]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // O idioma mora na URL (/, /en, /es): o botão navega para o endereço
  // do próximo idioma mantendo a rota atual.
  const toggleLang = () => {
    const cur = i18n.language
    const next: Lang = cur.startsWith('pt') ? 'en' : cur.startsWith('en') ? 'es' : 'pt'
    const { pathname, search, hash } = window.location
    window.location.href = withLang(stripLang(pathname.replace(/\/+$/, '') || '/'), next) + search + hash
  }
  const lang = i18n.language.startsWith('pt')
    ? 'PT'
    : i18n.language.startsWith('es')
      ? 'ES'
      : 'EN'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-content flex h-[72px] items-center justify-between">
        <a href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-base font-black text-white">
            A
          </span>
          <span className="text-lg">
            Arkai<span className="text-muted"> Solutions</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {t(l.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-ink"
            aria-label="Toggle language"
          >
            <IconGlobe width={15} height={15} />
            {lang}
          </button>
          <a href="/diagnostico" className="btn-primary hidden sm:inline-flex">
            {t('nav.contact')}
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <IconClose width={18} height={18} /> : <IconMenu width={18} height={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <div className="container-content flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted hover:bg-surface hover:text-ink"
              >
                {t(l.key)}
              </a>
            ))}
            <a
              href="/diagnostico"
              className="btn-primary mt-2"
              onClick={() => setOpen(false)}
            >
              {t('nav.contact')}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
